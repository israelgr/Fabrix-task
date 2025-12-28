import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { celebrate, Joi, Segments } from 'celebrate';
import { applicationController } from '../controllers/applicationController';
import { uploadCV } from '../middleware/upload';
import { validateCVFile } from '../middleware/validation';
import { validateFileContent } from '../middleware/fileSecurityValidator';

const router = Router();

const applyRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 applications per IP per 15 minutes
  message: {
    code: 'RATE_LIMITED',
    message: 'Too many applications submitted. Please try again in 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const applyParamsSchema = celebrate({
  [Segments.PARAMS]: Joi.object({
    id: Joi.string().required().pattern(/^job-\d+$/).messages({
      'string.pattern.base': 'Invalid job ID format',
      'any.required': 'Job ID is required'
    })
  })
});

const applyBodySchema = celebrate({
  [Segments.BODY]: Joi.object({
    email: Joi.string().email().required().messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    })
  })
});

const getApplicationParamsSchema = celebrate({
  [Segments.PARAMS]: Joi.object({
    id: Joi.string().uuid().required().messages({
      'string.guid': 'Invalid application ID format',
      'any.required': 'Application ID is required'
    })
  })
});

router.post(
  '/jobs/:id/apply',
  applyRateLimiter,
  applyParamsSchema,
  uploadCV,
  validateFileContent,
  applyBodySchema,
  validateCVFile,
  applicationController.submitApplication
);

router.get(
  '/applications/:id',
  getApplicationParamsSchema,
  applicationController.getApplication
);

export default router;
