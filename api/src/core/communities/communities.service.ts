
import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.interface.js';
@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(name?: string): Community[] {
    if (!name) {
      return this.communities;
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(name.toLowerCase()),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);

    if (!community) {
      throw new NotFoundException(`Community with ID ${id} not found`);
    }

    return community;
  }

  create(data: Omit<Community, 'id' | 'createdAt'>): Community {
    const community: Community = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}
