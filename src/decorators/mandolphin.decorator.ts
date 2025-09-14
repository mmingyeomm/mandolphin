import { SetMetadata } from '@nestjs/common';

export const MANDOLPHIN_KEY = 'mandolphin';
export const Mandolphin = () => {
    console.log('Mandolphin decorator applied');
    return SetMetadata(MANDOLPHIN_KEY, true);
};