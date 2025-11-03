import { Router } from "express";
import { AvailableUserRoles, UserRolesEnum } from "../utils/constants.js";
import { validateProjectPermission } from "../middleware/auth.middleware.js";
import { deleteNote, getNoteById, updateNote } from "../controllers/note.controllers.js";
const router = Router();

router.route("/:projectId")
    .get(
        validateProjectPermission([UserRolesEnum.ADMIN,
            UserRolesEnum.MEMBER
        ]),
        getNotes)
    .post(
        validateProjectPermission([UserRolesEnum.ADMIN],
            UserRolesEnum.MEMBER),
            createNote)

router 
    .route("/:projectId/n/:noteId")
    .get(validateProjectPermission(AvailableUserRoles), getNoteById)
    .put(validateProjectPermission([UserRolesEnum.ADMIN]), updateNote)
    .delete(validateProjectPermission([UserRolesEnum.ADMIN]), deleteNote)            



export default router