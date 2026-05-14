import { Auction } from '@auction/shared';

const testAuction: Auction = {
  id: '1',
  title: 'Test Auction',
  description: 'First auction',
  startingPrice: 100,
  currentHighestBid: 100,
  startTime: new Date(),
  endTime: new Date(),
  status: 'scheduled',
  createdBy: 'user-1'
};

console.log('Auction platform starting...', testAuction.title);