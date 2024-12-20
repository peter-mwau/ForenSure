// Import AES-JS properly
import * as aesJs from 'aes-js';
import crypto from 'crypto';

// Function to generate a random initialization vector (IV)
function generateIV() {
    return crypto.randomBytes(16);
}

// Function to generate HMAC
function calculateHMAC(data, key) {
    const hmac = crypto.createHmac('sha256', key);
    hmac.update(data);
    return new Uint8Array(hmac.digest());
}

// Function to securely clear sensitive data from memory
function clearBytes(array) {
    for (let i = 0; i < array.length; i++) {
        array[i] = 0;
    }
}

// Function to pad data using PKCS7
function padPKCS7(data) {
    const padLength = 16 - (data.length % 16);
    return new Uint8Array([...data, ...new Uint8Array(padLength).fill(padLength)]);
}

// Function to remove and validate PKCS7 padding
function unpadPKCS7(data) {
    const padLength = data[data.length - 1];

    // Validate padding length
    if (padLength < 1 || padLength > 16) {
        throw new Error("Invalid padding length");
    }

    // Verify padding bytes
    for (let i = data.length - padLength; i < data.length; i++) {
        if (data[i] !== padLength) {
            throw new Error("Invalid padding bytes");
        }
    }

    return data.slice(0, -padLength);
}

// Helper function to convert text to bytes
function textToBytes(text) {
    return new TextEncoder().encode(text);
}

// Helper function to convert bytes to text
function bytesToText(bytes) {
    return new TextDecoder().decode(bytes);
}

// Helper function to convert hex to bytes
function hexToBytes(hex) {
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < hex.length; i += 2) {
        bytes[i / 2] = parseInt(hex.substr(i, 2), 16);
    }
    return bytes;
}

// Helper function to convert bytes to hex
function bytesToHex(bytes) {
    return Array.from(bytes)
        .map(byte => byte.toString(16).padStart(2, '0'))
        .join('');
}

// Function to encrypt text using AES CBC mode with HMAC authentication
function encrypt(text, key) {
    let textBytes, keyBytes, paddedTextBytes, encryptedBytes;

    try {
        // Convert text to bytes using TextEncoder
        textBytes = textToBytes(text);

        // Generate a random IV
        const iv = generateIV();

        // Convert key from hex to bytes
        keyBytes = hexToBytes(key);

        // Validate key length
        if (![16, 24, 32].includes(keyBytes.length)) {
            throw new Error("Invalid AES key length. Must be 16, 24, or 32 bytes.");
        }

        // Pad text bytes to be a multiple of 16 bytes
        paddedTextBytes = padPKCS7(textBytes);

        // Create an AES CBC instance
        const aesCbc = new aesJs.ModeOfOperation.cbc(keyBytes, iv);

        // Encrypt the text
        encryptedBytes = aesCbc.encrypt(paddedTextBytes);

        // Combine IV and encrypted bytes
        const combinedBytes = new Uint8Array(iv.length + encryptedBytes.length);
        combinedBytes.set(iv);
        combinedBytes.set(encryptedBytes, iv.length);

        // Calculate HMAC of IV + encrypted data
        const hmac = calculateHMAC(combinedBytes, keyBytes);

        // Combine everything: IV + encrypted data + HMAC
        const finalBytes = new Uint8Array(combinedBytes.length + hmac.length);
        finalBytes.set(combinedBytes);
        finalBytes.set(hmac, combinedBytes.length);

        // Convert to hex
        return bytesToHex(finalBytes);

    } finally {
        // Clean up sensitive data
        if (textBytes) clearBytes(textBytes);
        if (keyBytes) clearBytes(keyBytes);
        if (paddedTextBytes) clearBytes(paddedTextBytes);
        if (encryptedBytes) clearBytes(encryptedBytes);
    }
}

// Function to decrypt text using AES CBC mode with HMAC verification
function decrypt(encryptedHex, key) {
    let encryptedBytes, keyBytes, decryptedBytes;

    try {
        // Convert encrypted hex to bytes
        encryptedBytes = hexToBytes(encryptedHex);

        // Convert key from hex to bytes
        keyBytes = hexToBytes(key);

        // Validate key length
        if (![16, 24, 32].includes(keyBytes.length)) {
            throw new Error("Invalid AES key length. Must be 16, 24, or 32 bytes.");
        }

        // Validate minimum length (16 bytes IV + 16 bytes data + 32 bytes HMAC)
        if (encryptedBytes.length < 64 || (encryptedBytes.length - 32) % 16 !== 0) {
            throw new Error("Invalid encrypted data length");
        }

        // Extract HMAC
        const hmacStart = encryptedBytes.length - 32;
        const receivedHmac = encryptedBytes.slice(hmacStart);
        const encryptedData = encryptedBytes.slice(0, hmacStart);

        // Verify HMAC
        const calculatedHmac = calculateHMAC(encryptedData, keyBytes);
        if (!timingSafeEqual(receivedHmac, calculatedHmac)) {
            throw new Error("Message authentication failed");
        }

        // Extract IV from the first 16 bytes
        const iv = encryptedData.slice(0, 16);

        // Extract encrypted text bytes
        const encryptedTextBytes = encryptedData.slice(16);

        // Create an AES CBC instance
        const aesCbc = new aesJs.ModeOfOperation.cbc(keyBytes, iv);

        // Decrypt the text
        decryptedBytes = aesCbc.decrypt(encryptedTextBytes);

        // Remove padding
        const unpaddedBytes = unpadPKCS7(decryptedBytes);

        // Convert bytes to text
        return bytesToText(unpaddedBytes);

    } finally {
        // Clean up sensitive data
        if (encryptedBytes) clearBytes(encryptedBytes);
        if (keyBytes) clearBytes(keyBytes);
        if (decryptedBytes) clearBytes(decryptedBytes);
    }
}

// Constant-time comparison of two arrays
function timingSafeEqual(a, b) {
    if (a.length !== b.length) {
        return false;
    }
    let result = 0;
    for (let i = 0; i < a.length; i++) {
        result |= a[i] ^ b[i];
    }
    return result === 0;
}

export { encrypt, decrypt };