export interface IPersonalizationProvider {
  domain: string;
  health(): Promise<boolean>;
}
