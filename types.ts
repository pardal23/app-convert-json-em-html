export interface ConverterState {
  jsonInput: string;
  parsedJson: Record<string, any> | null;
  htmlOutput: string;
  error: string | null;
}

export type TabOption = 'code' | 'preview';