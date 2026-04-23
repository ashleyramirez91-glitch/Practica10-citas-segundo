export type DraftPatient = {
  name: string
  caretaker: string
  email: string
  date: string
  symptoms: string
}

export type Patient = DraftPatient & {
  id: string
}