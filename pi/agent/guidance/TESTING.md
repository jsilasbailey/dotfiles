# Testing

When writing code based tests

## Write long-lasting tests

- Prefer behavior-oriented (integration-style) tests over many implementation-coupled unit tests. Use focused unit tests where they are the clearest way to exercise the behavior.
- In UI tests, prefer accessible roles and DOM labels that assistive technology users rely on over test IDs.

## Write easy-to-read tests

- Follow a Setup, Execute, Teardown paragraph structure, with assertions clearly grouped after execution and cleanup when needed.
- If asserting on a value, make the same expected value visible in Setup instead of hiding it in a factory default or fixture.
- Do not share a single mutable fixture across multiple tests. Use helper methods and factories to construct objects and fixtures for each test.

```ruby
# Bad: the expected name is hidden in build_object's defaults.
test "returns the name" do
  object_under_test = build_object

  result = execute(object_under_test)

  expect(result).to eq("Jane")
end

# Good: the expected value is explicit in Setup.
test "returns the name" do
  expected_name = "Jane"
  object_under_test = build_object(name: expected_name)

  result = execute(object_under_test)

  expect(result).to eq(expected_name)
end
```

Prefer assertions against entire relevant object structures over comparing field by field. Assert on a single field when that field is the entire point of the test; do not couple tests to unrelated fields.

```ruby
# Bad: fragmented assertions obscure the expected structure.
expect(result[:a]).to eq("a")
expect(result[:b]).to eq("b")

# Good: define expected_result in Setup, then compare the structure.
expected_result = { a: "a", b: "b" }
# ...execute the behavior...
expect(result).to eq(expected_result)
```

## Prefer table-driven tests for repeated assertions

When several tests share the same setup, operation, and assertion but vary the inputs and expected results, consider a table-driven test. 
Keep the inputs and expected output together in each row. Give each row a descriptive name and register it as an independent test so failures are easy to identify.

```ruby
[
  ["match identical times", [:morning], [:morning], true],
  ["reject different times", [:morning], [:night], false],
  ["allow extra slots", [:morning], [:morning, :night], true],
].each do |description, baseline, comparison, expected|
  test description do
    expect(compatible?(baseline, comparison)).to eq(expected)
  end
end
```

## Use tests to document complicated logic

Include simple, named examples that explain the business rules behind a complicated algorithm. 
Show at least one case where the obvious approach gives the wrong answer. 
Exhaustive or property-based tests complement these examples rather than replace them.

## Extract reusable test operations

Extract repeated operations into descriptively named helpers at the narrowest scope where they're reused. 
Name helpers for what they do, not how they work. 
Move repeated dependency lookups and other test infrastructure into those helpers or the test suite's setup.

Keep meaningful steps visible in the test. 
For example, if completion order matters, call `process_job_a` and `process_job_b` in the order being tested rather than hiding both calls inside `process_all_jobs`.

## Test data builders

When a test data builder (method/function/etc.) has multiple inputs, give each input a sensible deterministic default and allow callers to override those defaults by name.

If the language lacks named arguments, use options object or equivalent. 
At the call site pass only the overrides that matter for the test. 
There should be a clear connection between the test setup data and the expectation data.

```
# good
def buildWombat(name: string = "Silly", weight: int = 25, weight_unit: string = "lbs")

# bad
def buildWombat() = {name: "Silly", weight: 25, weight_unit: "lbs}
```

### Use builders for expected results too

When comparing a large result, use a builder with deterministic defaults for incidental fields. 

Explicitly override the values that demonstrate the behavior under test. Derive expected business values from the scenario, not from the actual result or the production logic being tested.

For generated IDs and timestamps, if only their presence matters, assert that they're present rather than predicting their exact values.
Use dependency injection for these non-deterministic results when possible instead of stubbing globals.

## Integration testing

### Test feature flags explicitly

Make the relevant flag states visible in setup. 
Test enabled and disabled behavior, including whether the existing workflow still works with the new feature off. 
Test each flag where it's enforced: a browser test that verifies no request was sent doesn't prove the server would withhold the response.

### Test independent asynchronous operations in both directions

When adding independent background work to an existing workflow, verify that:

- The real workflow schedules both operations, not just that manually invoked workers work.
- Both operations can finish in either order without losing results.
- Each operation can succeed when the other fails.
- Retrying one operation doesn't overwrite the other's successful result.

Control execution order explicitly rather than relying on sleeps or timing assumptions.

### Test meaningful successful outcomes

Include at least one representative case that produces the business outcome the feature was built to deliver. 
For example, a comparison that returns “could not assess” doesn't prove that a real mismatch is detected. 
When persistence matters, read the result back from storage and verify what was saved.
