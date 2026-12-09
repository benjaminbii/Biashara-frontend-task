export interface NavLink {
    label: string;
    href: string;
    /** Marks the link for the page being shown (rendered with aria-current). */
    current?: boolean;
}
