import {
    getEvents, 
    createEvent, 
    getEventById, 
    updateEvent, 
    deleteEvent } 
    from "../Controllers/EventController";
import Express from "express";
const router = Express.Router();

router.get("/events", getEvents);
router.post("/events", createEvent);
router.get("/events/:id", getEventById);
router.put("/events/:id", updateEvent);
router.delete("/events/:id", deleteEvent);

export default router;router.get("/", getEvents);
router.post("/", createEvent);
router.get("/:id", getEventById);
router.put("/:id", updateEvent);
router.delete("/:id", deleteEvent);