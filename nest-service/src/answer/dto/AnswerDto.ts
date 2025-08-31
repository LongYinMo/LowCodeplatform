export class AnswerDto {
  public readonly questionId: string
  public readonly answers: Record<string, string> // 等同于 { [key: string]: string }
}
