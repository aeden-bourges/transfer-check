# Zero Independent Judgment Experiment

## Problem
A learner can complete a realistic work simulation successfully with support while still lacking the judgment needed to handle a similar situation independently.

This prototype tests whether progressively supported performance on one task transfers to an unaided parallel task.

## Hypothesis

If support develops reusable judgment, the learner should apply the same reasoning process to a different scenario without assistance.

If the learner improves only on the supported task, the support may have improved the submission without developing transferable capability.

## Core Flow

1. Complete Task A without support.
2. Receive progressively stronger support.
3. Revise the Task A response.
4. Complete Task B without support.
5. Compare all three responses using the same rubric.

## Scope

The prototype contains:

* one supported product-diagnosis scenario;
* one unaided transfer scenario;
* three levels of prewritten support;
* one shared scoring rubric;
* a simple comparison screen;
* session-only state.

## Out of Scope

This version does not include:

* AI-generated tutoring;
* accounts or authentication;
* a database;
* APIs nor MCPs;
* multiple professional roles;
* automated natural-language scoring;
* scientifically validated measurement of capability;
* a recreation of Zero’s full product.

This is an untested product prototype. It demonstrates a possible mechanism for separating supported performance from unaided transfer, but it does not establish that the rubric reliably measures professional judgment or that the support causes learning.

## Technical Stack

* HTML
* CSS
* JavaScript
* static deployment

## Cut Line

The MVP is complete when:

* Task A can be completed without help;
* the learner can open progressive support;
* the original answer is preserved;
* the learner can revise their Task A answer;
* Task B can be completed without support;
* all three answers can be reviewed using the same rubric;
* the entire flow works from start to finish;
* the full workflow has been tested manually.

Anything beyond this is optional.