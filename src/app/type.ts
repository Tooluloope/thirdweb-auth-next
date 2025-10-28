export interface GetOwnersResponse {
  result: Result
}

export interface Result {
  owners: Owner[]
  pagination: Pagination
}

export interface Owner {
  address: string
  amount: string
  tokenId: string
}

export interface Pagination {
  hasMore: boolean
  limit: number
  page: number
}