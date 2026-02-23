export interface AnimeTitle {
  romaji: string
  english?: string
  native?: string
}

export interface CoverImage {
  extraLarge?: string
  large: string
  medium: string
  color?: string
}

export interface StartDate {
  year?: number
  month?: number
  day?: number
}

export interface Tag {
  id: number
  name: string
  rank?: number
}

export interface Studio {
  name: string
}

export interface Anime {
  id: number
  title: AnimeTitle
  description?: string
  coverImage: CoverImage
  bannerImage?: string
  episodes?: number
  duration?: number
  status?: string
  startDate?: StartDate
  endDate?: StartDate
  season?: string
  seasonYear?: number
  averageScore?: number
  meanScore?: number
  popularity?: number
  favourites?: number
  genres?: string[]
  tags?: Tag[]
  studios?: {
    nodes: Studio[]
  }
  format?: string
  source?: string
}

export interface PageInfo {
  hasNextPage: boolean
  total?: number
}

export interface ApiResponse<T> {
  data: T
  error?: string
}

