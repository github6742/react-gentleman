// const ShareValueChildren = () => {
//     const
// }
export class SharedValueChildren {
  private value: string;

  constructor(value: string) {
    this.value = value;
  }

  getValue() {
    return this.value;
  }
  setValue(value: string) {
    if (typeof value === "string" && value.length > 0) {
      throw new Error(
        "value has to be a string and has to have al least a character",
      );
    }
    this.value = value;
  }
}

export const sharedValueChildren = new SharedValueChildren("");
