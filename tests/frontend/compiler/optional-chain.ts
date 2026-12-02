// @ts-ignore: decorator
@global const ASC_GC_TESTING: i32 = 1;

class Nested {
  b: Nested | null = null;
  c: string = "c";
}

class TemporaryReceiver {
  private value: string = "temporary";

  get b(): string {
    __collect();
    return this.value;
  }
}

function property(a: Nested | null): Nested | null {
  return a?.b;
}

function nested(a: Nested | null): string | null {
  return a?.b?.c;
}

let fooCalls: i32 = 0;


@noinline
function foo(): TemporaryReceiver | null {
  ++fooCalls;
  return new TemporaryReceiver();
}

function temporaryReceiver(): string | null {
  return foo()?.b;
}

const a = new Nested();
assert(property(null) == null);
assert(property(a) == null);
assert(nested(null) == null);
assert(nested(a) == null);

a.b = new Nested();
assert(property(a) == a.b);
assert(nested(a) == "c");

let receiver: Nested | null = null;
let suffix = "";
assert(receiver?.c.concat((suffix = "!")) == null);
assert(suffix == "");
receiver = a;
assert(receiver?.c.concat((suffix = "!")) == "c!");
assert(suffix == "!");

assert(temporaryReceiver() == "temporary");
assert(fooCalls == 1);
