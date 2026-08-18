import { Request, Response } from 'express';
import { BackupService } from './services/BackupService';

export const createBackup = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'system';
    const type = req.body.type || 'FULL';
    const backup = await BackupService.getInstance().createBackup({ type, createdBy: userId });
    return res.status(201).json({ success: true, data: backup });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const listBackups = async (req: Request, res: Response) => {
  try {
    const backups = await BackupService.getInstance().getBackups();
    return res.status(200).json({ success: true, data: backups });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getBackup = async (req: Request, res: Response) => {
  try {
    const backupId = req.params.id as string;
    const backup = await BackupService.getInstance().getBackupById(backupId);
    if (!backup) {
      return res.status(404).json({ success: false, message: `Backup '${backupId}' not found` });
    }
    return res.status(200).json({ success: true, data: backup });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const verifyBackup = async (req: Request, res: Response) => {
  try {
    const backupId = req.params.id as string;
    const result = await BackupService.getInstance().verifyBackup(backupId);
    return res.status(200).json({ success: true, data: result });
  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};
