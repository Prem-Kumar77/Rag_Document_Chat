import * as documentService from "../services/document.service.js";

export async function uploadDocument(req, res, next) {
  try {
    const document = await documentService.uploadDocument(req.userId, req.file);
    res.status(201).json({ document });
  } catch (err) {
    next(err);
  }
}

export async function listDocuments(req, res, next) {
  try {
    const documents = await documentService.listDocuments(req.userId);
    res.json({ documents });
  } catch (err) {
    next(err);
  }
}

export async function getDocument(req, res, next) {
  try {
    const document = await documentService.getDocument(req.userId, req.params.id);
    res.json({ document });
  } catch (err) {
    next(err);
  }
}

export async function deleteDocument(req, res, next) {
  try {
    const result = await documentService.deleteDocument(req.userId, req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
