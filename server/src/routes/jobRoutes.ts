import { Router } from 'express';
import { celebrate, Joi, Segments } from 'celebrate';
import { jobController } from '../controllers/jobController';

const router = Router();

const jobIdParamsSchema = celebrate({
  [Segments.PARAMS]: Joi.object({
    id: Joi.string().required().pattern(/^job-\d+$/).messages({
      'string.pattern.base': 'Invalid job ID format',
      'any.required': 'Job ID is required'
    })
  })
});

router.get('/', jobController.getAllJobs);
router.get('/:id', jobIdParamsSchema, jobController.getJobById);

export default router;
