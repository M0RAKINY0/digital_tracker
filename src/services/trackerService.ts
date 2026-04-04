import express from 'express'
import { prisma } from '../lib/prisma'
import { trackerSchema } from '../schema/tracker'
import { PrismaClient } from '../generated/prisma/client'


type CreateTrackerInput = {
    userId: string;
    mood: string;
    reflection: string;
    entryDate: Date;
};

type UpdateTrackerInput = {
    id: string;
    mood: string;
    reflection: string;
    entryDate: Date;
};
type DeleteTrackerInput = {
    id: string;
};
type GetTrackerInput = {
    id: string;
};
type GetAllTrackersInput = {
    userId: string;
};
type GetTrackerByDateInput = {
    userId: string;
    date: Date;
};
export const createTrackerService = async (data: CreateTrackerInput) => {
    const { error, value  } =trackerSchema.validate({mood: data.mood, reflection: data.reflection, entryDate: data.entryDate });
    if (error){
        throw new Error (error.details?.[0]?.message || "Invalid tracker data");
    }
    
    const entry = await prisma.journalEntry.create({
        data:{
            userId: data.userId, 
            mood: value.mood,
            reflection: value.reflection,
        },
    });
    return entry;
}
export const updateTracker = async (data: UpdateTrackerInput) => {
    const { error, value  } =trackerSchema.validate({mood: data.mood, reflection: data.reflection, entryDate: data.entryDate });
    if (error){
        throw new Error (error.details?.[0]?.message || "Invalid tracker data");
    }
    const updatedEntry = await prisma.journalEntry.update({
        where: {id: data.id },
        data:{
            mood: value.mood,
            reflection: value.reflection,
            entryDate: value.entryDate,
        },
    });
    return updatedEntry;
}
export const deleteTracker = async (data: DeleteTrackerInput) => {
    const deletedEntry = await prisma.journalEntry.delete({
        where: {id: data.id},
    });
    return deletedEntry;
}