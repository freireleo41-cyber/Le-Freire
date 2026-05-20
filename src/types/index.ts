/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface Brand {
  id: string;
  name: string;
  description: string;
  status: 'consolidated' | 'developing' | 'conceptual';
  role: string;
}

export interface AtuationAxis {
  id: string;
  title: string;
  description: string;
}

export interface Essay {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  slug: string;
}
