window.QUIZ = [
  {
    id: "public-key-cryptography/1/q1",
    stem: "With <i>p</i> = 3 and <i>q</i> = 11, which pair of numbers can Alice safely publish?",
    options: ["<i>n</i> = 33 and <i>e</i> = 3", "<i>p</i> = 3 and <i>q</i> = 11", "<i>φ</i> = 20 and <i>e</i> = 3", "<i>e</i> = 3 and <i>d</i> = 7"],
    answer: 0,
    why: "The public key is (<i>n</i>, <i>e</i>). Revealing <i>p</i>, <i>q</i>, <i>φ(n)</i> or <i>d</i> lets anyone compute the private key. <a href=\"https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/mit6_1200j_s24_lec10.pdf\">MIT Lecture 10, §3</a>"
  },
  {
    id: "public-key-cryptography/1/q2",
    stem: "Why is <i>e</i> = 5 not allowed when <i>φ(n)</i> = 20?",
    options: ["5 is bigger than <i>p</i> = 3", "5 is not a prime number", "5 shares a factor with 20", "5 makes <i>n</i> too small"],
    answer: 2,
    why: "<i>e</i> must satisfy gcd(<i>e</i>, <i>φ(n)</i>) = 1, and gcd(5, 20) = 5. Without that, no <i>d</i> exists. Lesson 2 shows why."
  },
  {
    id: "public-key-cryptography/1/q3",
    stem: "Encrypt <i>m</i> = 5 with the public key (33, 3). What is <i>c</i>?",
    options: ["<i>c</i> = 15", "<i>c</i> = 26", "<i>c</i> = 125", "<i>c</i> = 5"],
    answer: 1,
    why: "5<sup>3</sup> = 125, and 125 − 3·33 = 26. A ciphertext is always between 0 and <i>n</i>−1, so 125 can't be one. Check with <code>pow(5, 3, 33)</code>."
  },
  {
    id: "public-key-cryptography/1/q4",
    stem: "Which statement is the factoring assumption that RSA's security rests on?",
    options: ["Multiplying two large primes is infeasible", "Decrypting without <i>d</i> is provably impossible", "Every <i>n</i> has exactly one prime factorisation", "Finding <i>p</i>, <i>q</i> from a large <i>n</i> is infeasible"],
    answer: 3,
    why: "Multiplying is easy; going back is believed hard. It's an assumption: \"we don't have a proof.\" Unique factorisation is true but isn't what keeps the key safe. <a href=\"https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/mit6_1200j_s24_lec10.pdf\">MIT Lecture 10, §3.1</a>"
  },
  {
    id: "public-key-cryptography/1/q5",
    stem: "<code>all(pow(pow(m, 3, 33), 7, 33) == m for m in range(33))</code> prints <code>True</code>. What does that establish?",
    options: ["This key is secure for every message", "Decryption works for every RSA key", "Decryption works for this one key", "Factoring 33 is hard in practice"],
    answer: 2,
    why: "It checks every message for one key, so it is exhaustive for that key only. Covering every key needs a proof (Lesson 3), and decrypting correctly says nothing about security (Lesson 5)."
  },
  {
    id: "public-key-cryptography/1/q6",
    stem: "Eve sees only the public key (33, 3). What is her quickest route to Alice's <i>d</i>?",
    options: ["Factor 33, then invert 3 mod <i>φ</i>", "Try ciphertexts until one repeats", "Compute 3<sup>−1</sup> mod 33 directly", "Guess <i>d</i> and encrypt to compare"],
    answer: 0,
    why: "33 = 3·11 gives <i>φ</i> = 20 and <i>d</i> = 3<sup>−1</sup> mod 20 = 7. Inverting 3 mod 33 fails outright, because gcd(3, 33) = 3 (Python raises <code>ValueError</code>): <i>d</i> lives mod <i>φ(n)</i>, not mod <i>n</i>."
  },
];
