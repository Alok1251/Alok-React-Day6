/**
 * AES-CBC encryption / decryption utilities.
 * Moved from services/ to lib/ — this is a pure utility, not an API service.
 */
import CryptoJS from 'crypto-js';
import { env } from '../config/env';

function getDecodedKey(): CryptoJS.lib.WordArray {
  if (!env.api.encryptionKey) {
    throw new Error('Missing VITE_PAYLOAD_ENCRYPTION_KEY for request encryption.');
  }
  return CryptoJS.enc.Base64.parse(env.api.encryptionKey);
}

export function encryptRequestData(requestBody: unknown): string {
  const serializedBody =
    typeof requestBody === 'string' ? requestBody : JSON.stringify(requestBody ?? {});
  const iv = CryptoJS.lib.WordArray.random(16);
  const decodedKey = getDecodedKey();
  // Backend expects AES-CBC with a random IV prefixed to the ciphertext before Base64 encoding.
  const encrypted = CryptoJS.AES.encrypt(
    CryptoJS.enc.Utf8.parse(serializedBody),
    decodedKey,
    { iv, padding: CryptoJS.pad.Pkcs7, mode: CryptoJS.mode.CBC },
  );
  return CryptoJS.enc.Base64.stringify(iv.concat(encrypted.ciphertext));
}

export function decryptResponseData(responseBody: unknown): string | unknown {
  if (!responseBody || typeof responseBody !== 'string') return responseBody;
  const byteCipherText = CryptoJS.enc.Base64.parse(responseBody);
  // First 16 bytes are the IV; remainder is the ciphertext.
  const iv = CryptoJS.lib.WordArray.create(byteCipherText.words.slice(0, 4), 16);
  const cipherText = CryptoJS.lib.WordArray.create(
    byteCipherText.words.slice(4),
    byteCipherText.sigBytes - 16,
  );
  const decodedKey = getDecodedKey();
  const decrypted = CryptoJS.AES.decrypt(
    { ciphertext: cipherText } as CryptoJS.lib.CipherParams,
    decodedKey,
    { iv, padding: CryptoJS.pad.Pkcs7, mode: CryptoJS.mode.CBC },
  );
  return decrypted.toString(CryptoJS.enc.Utf8);
}

export function decodeApiResponse(responseData: unknown): unknown {
  if (!responseData || typeof responseData !== 'object') return responseData;
  const rd = responseData as Record<string, unknown>;
  if (!rd.ResponseData) return responseData;
  // Some APIs return encrypted JSON inside ResponseData, others return plain JSON.
  const decryptedString = decryptResponseData(rd.ResponseData);
  try {
    return JSON.parse(decryptedString as string);
  } catch {
    return decryptedString;
  }
}
