// Public catalog data for Server Components. Cached with 'use cache' so these pages
// prerender (and revalidate hourly) instead of hitting the API on every request.
import { cacheLife, cacheTag } from 'next/cache';
import { fetchGql } from '@/lib/graphql/fetcher';
import { SERVICES, SERVICE, CARE_PLANS, PRODUCTS, PRODUCT, TAX_RATES } from '@/graphql/catalog';

export async function getServices() {
    'use cache';
    cacheLife('hours');
    cacheTag('catalog');
    return (await fetchGql(SERVICES)).services;
}

export async function getService(slug) {
    'use cache';
    cacheLife('hours');
    cacheTag('catalog', `service:${slug}`);
    return (await fetchGql(SERVICE, { slug })).service;
}

export async function getCarePlans() {
    'use cache';
    cacheLife('hours');
    cacheTag('catalog');
    return (await fetchGql(CARE_PLANS)).carePlans;
}

export async function getProducts() {
    'use cache';
    cacheLife('hours');
    cacheTag('catalog');
    return (await fetchGql(PRODUCTS)).products;
}

export async function getProduct(id) {
    'use cache';
    cacheLife('hours');
    cacheTag('catalog', `product:${id}`);
    return (await fetchGql(PRODUCT, { id })).product;
}

export async function getTaxRates() {
    'use cache';
    cacheLife('hours');
    cacheTag('catalog');
    return (await fetchGql(TAX_RATES)).taxRates;
}
