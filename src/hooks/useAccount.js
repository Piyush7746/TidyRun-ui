'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { gqlRequest } from '@/lib/graphql/client';
import { queryKeys } from '@/lib/react-query/queryKeys';
import {
    MY_ADDRESSES, MY_PHONES, MY_VEHICLES,
    ADD_ADDRESS, UPDATE_ADDRESS, DELETE_ADDRESS,
    ADD_PHONE, UPDATE_PHONE, DELETE_PHONE,
    ADD_VEHICLE, UPDATE_VEHICLE, DELETE_VEHICLE,
} from '@/graphql/profile';

export const useAddresses = (opts = {}) => useQuery({
    queryKey: queryKeys.account.addresses(),
    queryFn: () => gqlRequest(MY_ADDRESSES).then((d) => d.myAddresses),
    ...opts,
});

export const usePhones = (opts = {}) => useQuery({
    queryKey: queryKeys.account.phones(),
    queryFn: () => gqlRequest(MY_PHONES).then((d) => d.myPhones),
    ...opts,
});

export const useVehicles = (opts = {}) => useQuery({
    queryKey: queryKeys.account.vehicles(),
    queryFn: () => gqlRequest(MY_VEHICLES).then((d) => d.myVehicles),
    ...opts,
});

const DOCS = {
    address: { key: queryKeys.account.addresses(), add: ADD_ADDRESS, update: UPDATE_ADDRESS, remove: DELETE_ADDRESS, addField: 'addAddress', updateField: 'updateAddress' },
    phone: { key: queryKeys.account.phones(), add: ADD_PHONE, update: UPDATE_PHONE, remove: DELETE_PHONE, addField: 'addPhone', updateField: 'updatePhone' },
    vehicle: { key: queryKeys.account.vehicles(), add: ADD_VEHICLE, update: UPDATE_VEHICLE, remove: DELETE_VEHICLE, addField: 'addVehicle', updateField: 'updateVehicle' },
};

/**
 * Save (add or update) and delete for 'address' | 'phone' | 'vehicle'.
 * save({ id?, input }) resolves to the saved record.
 */
export function useAccountRecord(kind) {
    const doc = DOCS[kind];
    const queryClient = useQueryClient();
    const invalidate = () => {
        queryClient.invalidateQueries({ queryKey: doc.key });
        // Address province / vehicle size change quotes
        queryClient.invalidateQueries({ queryKey: ['catalog', 'quote'] });
    };
    const save = useMutation({
        mutationFn: ({ id, input }) => (id
            ? gqlRequest(doc.update, { id, input }).then((d) => d[doc.updateField])
            : gqlRequest(doc.add, { input }).then((d) => d[doc.addField])),
        onSuccess: invalidate,
    });
    const remove = useMutation({
        mutationFn: (id) => gqlRequest(doc.remove, { id }),
        onSuccess: invalidate,
    });
    return { save, remove };
}
