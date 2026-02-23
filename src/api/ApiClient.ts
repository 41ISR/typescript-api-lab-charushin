export class ApiError extends Error {
    status: number

    constructor(status: number, message: string) {
        super(message)
        this.status = status
        this.name = "ApiError"
    }
}

class ApiClient {
    private baseUrl: string

    constructor(baseUrl: string = 'https://graphql.anilist.co') {
        this.baseUrl = baseUrl
    }

    private async request<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
        try {
            const response = await fetch(this.baseUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    query,
                    variables
                })
            })

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}))
                throw new ApiError(
                    response.status,
                    errorData.errors?.[0]?.message || `HTTP ${response.status}: ${response.statusText}`
                )
            }

            const result = await response.json()
            
            if (result.errors) {
                throw new ApiError(0, result.errors[0].message)
            }

            return result.data as T
        } catch (error) {
            if (error instanceof ApiError) {
                throw error
            }
            throw new ApiError(
                0,
                `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`
            )
        }
    }

    async getAnime(id: number): Promise<{ Media: Record<string, unknown> }> {
        const query = `
            query ($id: Int) {
                Media (id: $id, type: ANIME) {
                    id
                    title {
                        romaji
                        english
                        native
                    }
                    description
                    coverImage {
                        extraLarge
                        large
                        medium
                        color
                    }
                    bannerImage
                    episodes
                    duration
                    status
                    startDate {
                        year
                        month
                        day
                    }
                    endDate {
                        year
                        month
                        day
                    }
                    season
                    seasonYear
                    averageScore
                    meanScore
                    popularity
                    favourites
                    genres
                    tags {
                        id
                        name
                        rank
                    }
                    studios {
                        nodes {
                            name
                        }
                    }
                    format
                    source
                }
            }
        `
        return this.request(query, { id })
    }

    async searchAnime(search: string, page: number = 1, perPage: number = 20): Promise<{
        Page: {
            pageInfo: { hasNextPage: boolean; total: number }
            media: Array<Record<string, unknown>>
        }
    }> {
        const query = `
            query ($search: String, $page: Int, $perPage: Int) {
                Page (page: $page, perPage: $perPage) {
                    pageInfo {
                        hasNextPage
                        total
                    }
                    media (search: $search, type: ANIME) {
                        id
                        title {
                            romaji
                            english
                            native
                        }
                        coverImage {
                            large
                            medium
                            color
                        }
                        episodes
                        seasonYear
                        averageScore
                        popularity
                        genres
                        format
                    }
                }
            }
        `
        return this.request(query, { search, page, perPage })
    }

    async getPopularAnime(page: number = 1, perPage: number = 20): Promise<{
        Page: {
            pageInfo: { hasNextPage: boolean; total: number }
            media: Array<Record<string, unknown>>
        }
    }> {
        const query = `
            query ($page: Int, $perPage: Int) {
                Page (page: $page, perPage: $perPage) {
                    pageInfo {
                        hasNextPage
                        total
                    }
                    media (type: ANIME, sort: POPULARITY_DESC) {
                        id
                        title {
                            romaji
                            english
                            native
                        }
                        coverImage {
                            large
                            medium
                            color
                        }
                        episodes
                        seasonYear
                        averageScore
                        popularity
                        genres
                        format
                    }
                }
            }
        `
        return this.request(query, { page, perPage })
    }

    async getTrendingAnime(page: number = 1, perPage: number = 20): Promise<{
        Page: {
            pageInfo: { hasNextPage: boolean; total: number }
            media: Array<Record<string, unknown>>
        }
    }> {
        const query = `
            query ($page: Int, $perPage: Int) {
                Page (page: $page, perPage: $perPage) {
                    pageInfo {
                        hasNextPage
                        total
                    }
                    media (type: ANIME, sort: TRENDING_DESC) {
                        id
                        title {
                            romaji
                            english
                            native
                        }
                        coverImage {
                            large
                            medium
                            color
                        }
                        episodes
                        seasonYear
                        averageScore
                        popularity
                        genres
                        format
                    }
                }
            }
        `
        return this.request(query, { page, perPage })
    }
}

export const apiClient = new ApiClient()
