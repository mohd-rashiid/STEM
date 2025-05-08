import { useMemo } from 'react';
import { useSelector } from 'react-redux';

import { useGetRoles, useGetEncryptLocalData } from './useHandleSessions';

export const permissionsData = [
  {
    title: 'member mufeeda',
    options: [
      {
        module: 'USER',
        isListReadAllowed: true,
        isDetailsReadAllowed: true,
        isCreateAllowed: false,
        isUpdateAllowed: false,
        isDeleteAllowed: false,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'PRODUCT',
        isListReadAllowed: true,
        isDetailsReadAllowed: false,
        isCreateAllowed: true,
        isUpdateAllowed: true,
        isDeleteAllowed: true,
        isArchiveAllowed: true,
        isRestoreAllowed: true,
      },
      {
        module: 'CATEGORY',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: true,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'BRAND',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: false,
        isUpdateAllowed: false,
        isDeleteAllowed: true,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'COLLECTION',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: false,
      },
      {
        module: 'SPECIAL_SALE',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: false,
        isUpdateAllowed: false,
        isDeleteAllowed: false,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'PRODUCT_ATTRIBUTE',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: true,
        isDeleteAllowed: true,
        isArchiveAllowed: true,
        isRestoreAllowed: true,
      },

      {
        module: 'ProductGroup',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: false,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'FINANCE_ATTRIBUTE',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: true,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },

      {
        module: 'GROUP',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: false,
        isUpdateAllowed: true,
        isDeleteAllowed: true,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'PICKUP_LOCATION',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: false,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'COUPON',
        isListReadAllowed: false,
        isDetailsReadAllowed: false,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: false,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'PAGE',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: true,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'BLOG',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: true,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'BLOG',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: true,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'ORDER',
        isListReadAllowed: false,
        isDetailsReadAllowed: false,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: true,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'REVIEW',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: false,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
      {
        module: 'BANNER',
        isListReadAllowed: false,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: false,
        isDeleteAllowed: true,
        isArchiveAllowed: false,
        isRestoreAllowed: false,
      },
    ],
  },
];

export const usePermission = (module) => {
  const { role } = useGetRoles();
  const memberDetails = useSelector((state) => state?.auth?.memberProfile);
  const serverPermissions = memberDetails?.memberRole?.permissions;
  // if any issue with sidebar uncomment this
  const { data: localPermissions } = useGetEncryptLocalData('permissions');

  const permissions = localPermissions || serverPermissions;
  console.log(permissions);
  return useMemo(() => {
    // for prod
    const userPermissions = permissions || [];
    // for testing
    // const userPermissions = permissionsData || [];

    // console.log('userPermissions', userPermissions);

    const modulePermissions = userPermissions.find((item) => item?.module === module);

    // console.log('modulePermissions>>>>>>>>>>>>', modulePermissions);
    const modules = userPermissions.map((item) => item.module);
    // console.log(modules); // ['PRODUCT', 'CATEGORY', 'BRAND']

    // sidebar
    if (!module) {
      if (role === 'super_admin') {
        return [];
      }
      return modules;
    }

    // modules
    if (role === 'super_admin') {
      return {
        isListReadAllowed: true,
        isDetailsReadAllowed: true,
        isCreateAllowed: true,
        isUpdateAllowed: true,
        isDeleteAllowed: true,
      };
    }

    return {
      isListReadAllowed: modulePermissions?.is_list_read_option_allowed || false,
      isDetailsReadAllowed: modulePermissions?.is_details_read_option_allowed || false,
      isCreateAllowed: modulePermissions?.is_create_option_allowed || false,
      isUpdateAllowed: modulePermissions?.is_update_option_allowed || false,
      isDeleteAllowed: modulePermissions?.is_delete_option_allowed || false,
    };
  }, [permissions, module, role]);
};

// is_archive_permission_allowed
// :
// false
// is_create_permission_allowed
// :
// true
// is_hard_delete_permission_allowed
// :
// false
// is_read_all_permission_allowed
// :
// true
// is_read_single_permission_allowed
// :
// true
// is_restore_permission_allowed
// :
// false
// is_update_permission_allowed
// :
// true
