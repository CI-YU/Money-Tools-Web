/**
 * AdSense ad unit slot IDs. After AdSense approval, create one display ad unit per
 * position (Ads > By ad unit > Display ads) and paste its data-ad-slot value here.
 * Empty = that position renders nothing in production.
 */
export const AD_SLOTS = {
	toolTop: '',
	toolMiddle: '',
	toolBottom: '',
} as const;

export type AdPosition = keyof typeof AD_SLOTS;
