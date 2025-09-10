import express from "express"
import { ActivityController } from "../controllers/activity.controller"


export const activityRouter = express.Router({ mergeParams: true })


// Activities (2)
activityRouter.get("/:date", ActivityController.listByDate)
activityRouter.delete("/:pit_id", ActivityController.remove)


// Event (2)
activityRouter.post("/events", ActivityController.createEvent)
activityRouter.patch("/:pit_id/events", ActivityController.updateEvent)


// Places (2)
activityRouter.post("/places", ActivityController.createPlace)
activityRouter.patch("/:pit_id/places", ActivityController.updatePlace)


// Voting (7)
activityRouter.get("/:pit_id/votes", ActivityController.getVotes)
activityRouter.post("/votes/:type", ActivityController.postVotesType)
activityRouter.post("/:pit_id/votes/:place_id", ActivityController.postVotesPlaceId)
activityRouter.post("/:pit_id/votes/:type/end", ActivityController.postVotesTypeEnd)
activityRouter.post("/:pit_id/voted/:type", ActivityController.postVotedType)
activityRouter.patch("/:pit_id/votes", ActivityController.patchVotes)
activityRouter.delete("/:pit_id/votes", ActivityController.deleteVotes)