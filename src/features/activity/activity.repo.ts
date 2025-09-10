export const ActivityRepo = {
  async listByDate(trip_id:number, date:string) { return [] },
  async remove(pit_id:number) { return { pit_id } },
}

export const EventRepo = {
  async create(trip_id:number, dto:any) { return { trip_id, ...dto } },
  async update(pit_id:number, dto:any) { return { pit_id, ...dto } },
}

export const PlaceRepo = {
  async add(trip_id:number, dto:any) { return { trip_id, ...dto } },
  async update(pit_id:number, dto:any) { return { pit_id, ...dto } },
}

export const VoteRepo = {
  async list(trip_id:number,pit_id:number){ return { type:"places", data:{} } },
  async initVotingBlock(trip_id:number,type:"places"|"events",body:any){ return { trip_id, type, ...body } },
  async addPlaceVote(trip_id:number,pit_id:number,place_id:number){ return { trip_id,pit_id,place_id } },
  async endVotingPlaces(trip_id:number,pit_id:number,body:any){ return { trip_id,pit_id,...body } },
  async endVotingEvents(trip_id:number,pit_id:number,body:any){ return { trip_id,pit_id,...body } },
  async votedPlaces(trip_id:number,pit_id:number){ return { trip_id,pit_id } },
  async votedEvents(trip_id:number,pit_id:number,body:any){ return { trip_id,pit_id,...body } },
  async patchVote(trip_id:number,pit_id:number,patch:any){ return { trip_id,pit_id,...patch } },
  async removeVotingBlock(trip_id:number,pit_id:number){ return { trip_id,pit_id } },
}
