Password Generator 🔐
A password generator that actually takes security seriously. Built with HTML, CSS, and JavaScript — uses crypto.getRandomValues() instead of Math.random(), so the randomness is cryptographically secure, not just "random enough."

What it does
You pick the length (anywhere from 4 to 50 characters), choose which character types to include, and hit generate. That's it.
Character options:

Lowercase (a–z)
Uppercase (A–Z)
Numbers (0–9)
Symbols (!@#$...)
Spaces
Exclude duplicate characters

There's also a strength indicator that updates in real-time as you change your settings — it weighs both length and character variety, so it's not just counting characters.

How to run it
Open index.html in any modern browser. No installs, no setup.
To copy your password, either click the copy icon or just hit Ctrl + C.

How the strength score works

Length accounts for 40% of the score
Character variety (lowercase, uppercase, numbers, symbols) accounts for the other 60%

Strength levels: Weak (below 40%) → Medium (40–70%) → Strong (70–100%)

A few things I want to add later

Dark / light mode toggle
Password history saved locally
Custom pattern options (like pronounceable passwords)


License
Free to use and modify for educational purposes.
