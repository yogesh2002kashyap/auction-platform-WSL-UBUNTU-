export interface Auction {
  id: string;
  title: string;
  description: string;
  startingPrice: number;
  currentHighestBid: number;
  startTime: Date;
  endTime: Date;
  status: 'scheduled' | 'active' | 'ended';
  createdBy: string;
}

export interface Bid {
  id: string;
  auctionId: string;
  userId: string;
  amount: number;
  placedAt: Date;
}

export interface User {
  id: string;
  email: string;
  username: string;
  createdAt: Date;
}