export type NavItem = readonly [label: string, path: string]
// Single source for the header and footer, so order and labels always match.
export const explore: NavItem[] = [['About', '/about'], ['Products', '/products'], ['Services', '/services'], ['Technologies', '/technologies'], ['Projects', '/projects']]
export const connect: NavItem[] = [['Careers', '/careers'], ['Contact', '/contact']]
