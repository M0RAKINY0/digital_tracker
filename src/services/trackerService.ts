import express from 'express'
import { prisma } from '../lib/prisma'
import { trackerSchema } from '../schema/tracker'
import { Mood, PrismaClient } from '../generated/prisma/client'


 export type CreateTrackerInput = {
    userId: string;
    mood: string;
    reflection: string;
    entryDate: Date;
};

export type UpdateTrackerInput = {
    id: string;
    mood: string;
    reflection: string;
    entryDate: Date;
};
export type DeleteTrackerInput = {
    id: string;
};
export type GetTrackerInput = {
    id: string;
};
export type GetAllTrackersInput = {
    userId: string;
};
export type GetTrackerByDateInput = {
    userId: string;
    date: Date;
};
export type GetTrackerByMoodInput = {
    userId: string;
    mood: string;
};
export type GetTrackerByReflectionInput = {
    userId: string;
    reflection: string;
};
export type GetTrackerByEntryDateInput = {
    userId: string;
    entryDate: Date;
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
export const getTracker = async (data: GetTrackerInput) => {
    const entry = await prisma.journalEntry.findUnique({
        where: {id: data.id},
    })
    return entry;
}

export const getAllTrackers = async (data: GetAllTrackersInput) => {
    const entries = await prisma.journalEntry.findMany({
        where: {userId: data.userId},
    })
    return entries;
}

export const getTrackerByDate = async (data: GetTrackerByDateInput) => {
    const entry = await prisma.journalEntry.findFirst({
        where: {userId: data.userId, entryDate: data.date},
    });
    return entry;
}

export const getTrackerByMood = async (data: GetTrackerByMoodInput) => {
    const entries = await prisma.journalEntry.findMany({
        where: {userId: data.userId, mood: data.mood as Mood},
    });
    return entries;
}

export const getTrackerByReflection = async (data: GetTrackerByReflectionInput) => {
    const entries = await prisma.journalEntry.findMany({
        where: {userId: data.userId, reflection: data.reflection},
    });
    return entries;
}

export const getTrackerByEntryDate = async (data: GetTrackerByEntryDateInput) => {
    const entries = await prisma.journalEntry.findMany({
        where: {userId: data.userId, entryDate: data.entryDate},
    });
    return entries;
}