# PaymentPulse

[Try the live demo](https://aisosaotote.com/#pulse)

A robust statistical model estimates typical spending and payment frequency from 21 synthetic observations. Change one value at a time to see what triggers review.

## Run locally

Use Node.js 20 or newer. No packages, keys or network connection required.

    node pulse.test.mjs
    node --input-type=module -e "import {predict} from './pulse.mjs'; console.log(predict('6000, 2'))"

Input: Amount in naira, payments this hour. Output: a decision and an explanation. The model and synthetic fixtures are in pulse.mjs.

## Method and limits

One sided modified Z scores use the median and median absolute deviation. The baseline includes an extreme outlier. The threshold is illustrative and no labelled fraud data was used.

The eight test cases check expected behaviour on examples and edge cases. They do not measure real world accuracy. Change the fixtures and rerun the tests to examine sensitivity.
