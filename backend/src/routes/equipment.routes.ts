import { Router } from "express";
import { EquipmentController } from "../controllers/equipment.controller.js";
import { EquipmentService } from "../services/equipment.service.js";
import { EquipmentRepo } from "../repositories/equipment.repository.js";
import { validate } from "../middlewares/validateMiddleware.js";
import {createEquipmentSchema,updateEquipmentSchema,equipmentIdSchema} from "../validators/equipment.validator.js";
import { EquipmentSocket } from "../sockets/equipment.socket.js";
import type { Server } from "socket.io";


export const createEquipmentRouter = (io: Server) => {
    const router = Router();

    const equipmentRepo = new EquipmentRepo();
    
    const equipmentSocket = new EquipmentSocket(io);

    const equipmentService = new EquipmentService(equipmentRepo,equipmentSocket);

    const equipmentController = new EquipmentController(equipmentService);

    router.post("/",validate(createEquipmentSchema),equipmentController.createEquipment);
    router.get("/",equipmentController.getAllEquipment)
    router.get("/:id",validate(equipmentIdSchema,"params"),equipmentController.getEquipmentById)
    router.patch("/:id",validate(equipmentIdSchema,"params"),validate(updateEquipmentSchema,"body"),equipmentController.updateEquipment)
    router.delete("/:id",validate(equipmentIdSchema,"params"),equipmentController.deleteEquipment)

    return router;
};