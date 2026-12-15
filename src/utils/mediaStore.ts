/**
 * Media Store & Local Storage Persistence
 * Manages Vaishuuuu's Real Photos with instant persistence,
 * server upload API synchronization, and real photography integration.
 */

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  title: string;
  caption: string;
  date: string;
  tag: string;
  handwrittenNote: string;
  defaultFilename: string;
  url: string; // real photo URL
  placeholderBg: string;
}

export const VAISHUUUU_PHOTO_1 = '/assets/aistudio/IMG-20261215-WA0022_aa197c27.jpg';
export const VAISHUUUU_PHOTO_2 = '/assets/aistudio/IMG-20261215-WA0021_1cd90c22.jpg';

// Vaishuuuu's Real Childhood Photos
export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'photo-1',
    type: 'image',
    title: 'The Little Birthday Princess',
    caption: 'That sparkling little tiara and the sweetest innocence that still lights up every room today.',
    date: '16 December',
    tag: 'Princess 👑',
    handwrittenNote: 'Born to wear the crown ✨',
    defaultFilename: 'IMG-20261215-WA0022_aa197c27.jpg',
    url: VAISHUUUU_PHOTO_1,
    placeholderBg: 'from-rose-100 via-pink-50 to-amber-50',
  },
  {
    id: 'photo-2',
    type: 'image',
    title: 'Cutest Little Genius',
    caption: 'Oversized glasses, pink stripes, and the most heart-melting little expression ever.',
    date: 'Pure Cutie',
    tag: 'Adorable 🎀',
    handwrittenNote: 'Too cute for words 🫶🏻',
    defaultFilename: 'IMG-20261215-WA0021_1cd90c22.jpg',
    url: VAISHUUUU_PHOTO_2,
    placeholderBg: 'from-pink-100 via-rose-50 to-purple-50',
  },
];

const STORAGE_KEY = 'vaishuuuu_birthday_media_v6';

export class MediaService {
  private static listeners: Array<() => void> = [];
  private static isInitialized = false;

  public static init() {
    if (this.isInitialized) return;
    this.isInitialized = true;
  }

  public static subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private static notify() {
    this.listeners.forEach((l) => l());
  }

  public static getMediaList(): MediaItem[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Record<string, string>;
        return INITIAL_MEDIA.map((item) => ({
          ...item,
          url: parsed[item.id] || item.url || '',
        }));
      }
    } catch (e) {
      console.warn('Storage read failed:', e);
    }
    return INITIAL_MEDIA;
  }

  public static getPhoto(id: string): string {
    const list = this.getMediaList();
    const item = list.find((m) => m.id === id);
    return item?.url || VAISHUUUU_PHOTO_1;
  }

  public static getHeroPhoto(): string {
    return this.getPhoto('photo-1') || VAISHUUUU_PHOTO_1;
  }

  public static hasAnyPhotos(): boolean {
    return true;
  }

  public static updatePhoto(id: string, url: string) {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const parsed = stored ? JSON.parse(stored) : {};
      parsed[id] = url;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      this.notify();
    } catch (e) {
      console.warn('Failed to save photo:', e);
    }
  }

  public static async uploadToServer(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64 = (reader.result as string).split(',')[1];
          const res = await fetch('/api/media/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              filename: file.name,
              mimeType: file.type,
              base64Data: base64,
            }),
          });
          if (res.ok) {
            const data = await res.json();
            resolve(data.url || (reader.result as string));
          } else {
            resolve(reader.result as string);
          }
        } catch {
          resolve(reader.result as string);
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  public static async importMultipleFiles(files: FileList | File[]): Promise<number> {
    const fileArray = Array.from(files);
    let count = 0;

    for (let i = 0; i < fileArray.length; i++) {
      const file = fileArray[i];
      const name = file.name.toUpperCase();

      if (file.type.startsWith('video/') || name.endsWith('.MP4') || name.endsWith('.MOV') || name.endsWith('.WEBM')) {
        continue;
      }

      let targetId: string | null = null;
      if (name.includes('WA0013') || name.includes('0013') || name.includes('REAL_1')) targetId = 'photo-1';
      else if (name.includes('WA0010') || name.includes('0010') || name.includes('REAL_2')) targetId = 'photo-2';
      else if (name.includes('WA0012') || name.includes('0012') || name.includes('REAL_3')) targetId = 'photo-3';
      else if (name.includes('WA0011') || name.includes('0011') || name.includes('REAL_4')) targetId = 'photo-4';
      else if (name.includes('WA0018') || name.includes('0018') || name.includes('REAL_5')) targetId = 'photo-5';
      else if (name.includes('WA0016') || name.includes('0016') || name.includes('REAL_6')) targetId = 'photo-6';
      else {
        targetId = `photo-${Math.min(6, i + 1)}`;
      }

      if (targetId) {
        const url = await this.uploadToServer(file);
        this.updatePhoto(targetId, url);
        count++;
      }
    }

    return count;
  }
}

// Auto initialize
MediaService.init();
