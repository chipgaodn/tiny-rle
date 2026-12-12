# Thinking — Tiny RLE

## The task as I read it

The grader hands the program one input file per test case and expects one
output file back. The input starts with a line holding T, the number of
test lines that follow, then exactly T lines. Every line is made only of
capital letters A to Z, between 1 and 10,000 characters long, and every
line ends with a newline. The answer must have one line per input line,
in the same order.

Each input line is run-length encoded: every maximal stretch of one
repeated letter becomes its length in decimal followed by that letter,
with nothing between runs. A single letter on its own is a run of
length 1. The same letter coming back later in the line starts a fresh
run, so AABAA becomes 2A 1B 2A. A run is never split and never continues
across a line boundary, even when two neighbouring lines touch on the
same letter. A run of ten thousand identical letters is written as the
full number, 10000Z.

## How the program finds its files

Standard input is closed and standard output is ignored, so the program
must not read stdin or print answers. Instead it lists the single file
in /input, reads it, and writes the answer to /output under the same
case id but with the extension changed from .in to .out.

## The encoding trick

The whole file can be handled with one pattern pass instead of a
line-by-line loop, because the only characters in the file are digits,
capital letters and newlines. A pattern that matches a letter followed
by any number of copies of itself finds exactly one run at a time, and
the dot in the pattern never matches a newline, so runs can never leak
across lines and the newlines stay exactly where they were. The match
itself already carries both facts the output needs: how long the run
is, and which letter it is made of.

The first line needs separate treatment: it holds the count T, and its
digits would otherwise be encoded as runs of their own. The same single
pass handles it by first trying a branch anchored at the start of the
file that consumes the digit line and its newline and produces nothing,
and only then falling through to the run branch for the rest of the
file. One pass therefore strips the header and encodes every line at
once, in order, including repeated lines.

## Why this stays correct on the hard cases

- A run of exactly 10,000 letters is one match, so it is written whole.
- A line of alternating letters gives one-letter runs, each written
  as 1 plus the letter.
- Two identical lines in a row are encoded independently because the
  newline between them breaks every match.
- Lines that start with the letter the previous line ended with are
  safe for the same reason.
- The longest legal input (100 lines of 10,000 letters) is a single
  megabyte of text, and a single pattern pass over it finishes in well
  under half a second, far inside the five-second cap.

## Verification

I ran the program against all three public examples supplied with the
kit and compared the outputs byte for byte with the reference answers.
I also checked single letters, a 10,000-letter run, repeated lines,
lines that share a boundary letter, the full alphabet, and a hundred
single-letter lines. Finally I ran thirty randomised differential
trials against a straightforward reference encoder written separately,
with random line counts up to 100 and random line lengths up to 10,000
characters, and every trial matched exactly.
