import type { Request, Response } from 'express'
import { prisma } from '../lib/prisma'
import {
  createTrackerService,
  updateTracker,
  deleteTracker,
  getTracker,
  getAllTrackers,
  getTrackerByDate,
  getTrackerByMood,
  getTrackerByReflection,
  getTrackerByEntryDate
} from '../services/trackerService'
// Commented out the types import as the file cannot be found and is causing an error
import { CreateTrackerInput, 
UpdateTrackerInput, 
DeleteTrackerInput, 
GetTrackerInput, 
GetAllTrackersInput, 
GetTrackerByDateInput, 
GetTrackerByMoodInput, 
GetTrackerByReflectionInput, 
GetTrackerByEntryDateInput } from '../services/trackerService'

export const createTrackerController = async (req: Request, res: Response) => {
    try {
        const { userId, mood, reflection, entryDate } = req.body
        const tracker = await createTrackerService({userId, mood, reflection, entryDate})
        return res.status(201).json(tracker)

    }catch(error){
        console.error('error creating tracker:', error)
        return res.status(500).json({error: 'Internal server error'})
    }
}