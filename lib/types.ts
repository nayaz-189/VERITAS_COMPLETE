export type Verdict = "SUPPORTED" | "CONTRADICTED" | "INSUFFICIENT_EVIDENCE" | "UNVERIFIABLE";
export type ClaimResult = {
  id:number; claim:string; verdict:Verdict; explanation:string;
  evidence:{title:string; url:string; note:string}[];
};
export type VerificationResult = { original:string; summary:string; claims:ClaimResult[]; createdAt:string; };