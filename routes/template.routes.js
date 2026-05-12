const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

const {
    getTemplates, getTemplate, createTemplate, updateTemplate,
    duplicateTemplate, deleteTemplate, uploadImage,
    previewTemplate, publishTemplate,
} = require('../controllers/template.controller');

const { protect } = require('../middleware/auth.middleware');
const { uploadToS3 } = require('../utils/s3Upload.utils');

// All template routes require authentication
router.use(protect);

// ─── Template CRUD ─────────────────────────────────────────────────────────────
router.get('/', getTemplates);
router.get('/:id', getTemplate);

router.post('/', [
    body('name').trim().notEmpty().withMessage('Template name required').isLength({ max: 200 }),
    body('editorMode').optional().isIn(['drag_drop', 'html']),
    body('category').optional().isIn(['newsletter', 'promotional', 'transactional', 'welcome', 'drip', 'custom']),
], createTemplate);

router.put('/:id', updateTemplate);
router.delete('/:id', deleteTemplate);

// ─── Special Actions ───────────────────────────────────────────────────────────
router.post('/:id/duplicate', duplicateTemplate);
router.post('/:id/preview', previewTemplate);
router.patch('/:id/publish', publishTemplate);

// ─── Image Upload to S3 ────────────────────────────────────────────────────────
router.post('/upload-image', uploadToS3.single('image'), uploadImage);

module.exports = router;