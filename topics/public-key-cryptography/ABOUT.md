This Topic starts from RSA with numbers small enough to do by hand and works toward one question: if RSA always decrypts correctly, is it secure? Each idea appears three ways: as math, as a short Python check and as a section of RFC 8017.

After this Topic you can:

- Make an RSA key pair by hand, encrypt and decrypt with it, and break it when the modulus is small
- Compute modular inverses with the extended Euclidean algorithm and powers with repeated squaring
- Prove that RSA decryption works, including messages that share a factor with the modulus, and say why testing every message is not a proof
- Show why textbook RSA is insecure, and how OAEP and PSS from RFC 8017 fix it
- Design a hybrid scheme with AES-GCM, key wrapping and signatures, and name the risks it still leaves
