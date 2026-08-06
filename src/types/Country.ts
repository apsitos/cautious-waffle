export type Country = {
  flags: {
    png: string
    svg: string
    alt: string
  }
  name: {
    common: string
    official: string
    nativeName: Partial<
      Record<
        string,
        {
          official: string
          common: string
        }
      >
    >
  }
  area: number
  population: number
}
