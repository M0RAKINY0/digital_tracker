import joi from 'joi'

export const trackerSchema = joi.object({
    mood : joi.string().valid('VERY_HAPPY', 'HAPPY', 'SAD', 'NEUTRAL', 'ANGRY', 'ANXIOUS', 'TIRED', 'VERY_SAD').required(),
    reflection : joi.string().required(),
    entryDate : joi.date().required(),
});