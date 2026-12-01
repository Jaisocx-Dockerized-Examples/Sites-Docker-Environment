// src/workspace_builder/workspace_builder_types/TokenLookupRet.ts

export class TokenLookupRet {
  numberOfBytes: number = 1;
  tokenFound: boolean = false;
  tokenOffset: number = 1;
  tokenLength: number = 1;
  offsetBbufTokenStart: number = 1;
  offsetBbufTokenFinish: number = 1;
  bbufOffset: number = 1;
  bbufLength: number = 1;

  constructor() {
    this.numberOfBytes = 1;
    this.tokenFound = false;
    this. tokenOffset = 1;
    this.tokenLength = 1;
    this. offsetBbufTokenStart = 1;
    this.offsetBbufTokenFinish = 1;
    this. bbufOffset = 1;
    this.bbufLength = 1;
  }
}

