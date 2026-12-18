import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';

const SCRIPT = path.resolve(__dirname, '..', 'scripts', 'insider-config.js');
const roots: string[] = [];

const newRoot = () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'insider-config-'));
  ['src/insider', 'android', 'ios'].forEach((dir) => fs.mkdirSync(path.join(root, dir), { recursive: true }));
  roots.push(root);
  return root;
};

const run = (root: string, partner?: string) => {
  const env = { ...process.env };
  delete env.INSIDER_PARTNER;
  if (partner !== undefined) {
    env.INSIDER_PARTNER = partner;
  }
  execFileSync(process.execPath, [SCRIPT, root], { env, stdio: 'ignore' });
  const read = (file: string) => fs.readFileSync(path.join(root, file), 'utf8');
  return {
    js: read('src/insider/config.generated.ts'),
    android: read('android/insider.properties'),
    ios: read('ios/Insider.generated.xcconfig'),
  };
};

const expected = (partner: string) => ({
  js: `export const INSIDER_PARTNER = ${JSON.stringify(partner)};\n`,
  android: `INSIDER_PARTNER=${partner}\n`,
  ios: `INSIDER_PARTNER = ${partner}\n`,
});

afterAll(() => {
  roots.forEach((root) => fs.rmSync(root, { recursive: true, force: true }));
});

describe('insider-config', () => {
  it('writes the partner from INSIDER_PARTNER to the JavaScript, Android and iOS config', () => {
    expect(run(newRoot(), 'examplepartner')).toEqual(expected('examplepartner'));
  });

  it('writes an empty partner when INSIDER_PARTNER is unset or empty and nothing is saved', () => {
    expect(run(newRoot())).toEqual(expected(''));
    expect(run(newRoot(), '')).toEqual(expected(''));
  });

  it('keeps the saved partner in every config when a later run has no INSIDER_PARTNER', () => {
    const root = newRoot();
    run(root, 'examplepartner');
    fs.rmSync(path.join(root, 'android', 'insider.properties'));

    expect(run(root)).toEqual(expected('examplepartner'));
    expect(run(root, '')).toEqual(expected('examplepartner'));
  });

  it('replaces the saved partner when INSIDER_PARTNER changes', () => {
    const root = newRoot();
    run(root, 'examplepartner');

    expect(run(root, 'otherpartner')).toEqual(expected('otherpartner'));
  });
});
