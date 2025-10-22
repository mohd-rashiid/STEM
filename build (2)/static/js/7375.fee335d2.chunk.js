'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [7375],
  {
    77375: (e, l, i) => {
      i.r(l), i.d(l, { default: () => O });
      var o = i(80899),
        t = i(65043),
        a = i(18403),
        s = i(73216),
        n = i(79456),
        d = i(24858),
        r = i(38246),
        _ = i(96446),
        p = i(19252),
        u = i(12110),
        c = i(74600),
        m = i(68903),
        v = i(94496),
        b = i(39336),
        x = i(94814),
        h = i(77739),
        A = i(71716),
        w = i(90310),
        R = i(22590),
        S = i(30743),
        j = i(15691),
        C = i(77804),
        g = i(83858),
        E = i(77105),
        f = i(70579);
      function O(e) {
        var l;
        let { open: i, setOpen: O, setOpenSchoolId: T } = e;
        const { memberRoleDetails: I, loading: y } = (0, n.d4)((e) => {
            var l, i;
            return {
              loading:
                null === e || void 0 === e || null === (l = e.memberRole) || void 0 === l
                  ? void 0
                  : l.loading,
              memberRoleDetails:
                null === e || void 0 === e || null === (i = e.memberRole) || void 0 === i
                  ? void 0
                  : i.memberRoleDetails,
            };
          }),
          D = (0, s.g)(),
          N = (0, s.Zp)(),
          U = (0, n.wA)();
        (0, t.useEffect)(() => {
          if (null !== D && void 0 !== D && D.id) {
            const e = { memberRoleId: null === D || void 0 === D ? void 0 : D.id };
            U((0, j.ZG)(e));
          }
        }, [U, null === D || void 0 === D ? void 0 : D.id]);
        const k = o
            .Ik()
            .shape({
              title: o.Yj().required('Title is required'),
              description: o.Yj(),
              options: o
                .YO()
                .of(
                  o.Ik({
                    module: o.Yj(),
                    is_create_option_allowed: o.lc(),
                    is_list_read_option_allowed: o.lc(),
                    is_details_read_option_allowed: o.lc(),
                    is_update_option_allowed: o.lc(),
                    is_delete_option_allowed: o.lc(),
                  })
                ),
            }),
          M = (0, t.useMemo)(() => {
            var e;
            return {
              title: (null === I || void 0 === I ? void 0 : I.title) || '',
              description: (null === I || void 0 === I ? void 0 : I.description) || '',
              options:
                null !== I && void 0 !== I && null !== (e = I.options) && void 0 !== e && e.length
                  ? I.options.map((e) => ({
                      module: e.module || '',
                      is_create_option_allowed: e.is_create_option_allowed || !1,
                      is_list_read_option_allowed: e.is_list_read_option_allowed || !1,
                      is_update_option_allowed: e.is_update_option_allowed || !1,
                      is_details_read_option_allowed: e.is_details_read_option_allowed || !1,
                      is_delete_option_allowed: e.is_delete_option_allowed || !1,
                    }))
                  : [
                      {
                        module: '',
                        is_create_option_allowed: !1,
                        is_list_read_option_allowed: !0,
                        is_update_option_allowed: !1,
                        is_details_read_option_allowed: !1,
                        is_delete_option_allowed: !1,
                      },
                    ],
            };
          }, [
            null === I || void 0 === I ? void 0 : I.description,
            null === I || void 0 === I ? void 0 : I.options,
            null === I || void 0 === I ? void 0 : I.title,
          ]),
          P = (0, d.mN)({ resolver: (0, a.t)(k), defaultValues: M }),
          {
            reset: L,
            handleSubmit: F,
            watch: H,
            control: $,
            formState: { isSubmitting: G },
          } = P,
          { fields: Y, append: B, remove: q } = (0, d.jz)({ control: $, name: 'options' });
        (0, t.useEffect)(() => {
          L(M);
        }, [M, L]);
        const z = F(async (e) => {
            const l = { state: { ...e }, dispatch: U, navigate: N },
              i = {
                state: { ...e },
                memberRoleId: null === I || void 0 === I ? void 0 : I._id,
                dispatch: U,
                navigate: N,
              };
            null !== I && void 0 !== I && I._id ? U((0, j.eS)(i)) : U((0, j.RR)(l));
          }),
          V = [
            { label: 'Course', value: 'COURSE' },
            { label: 'content', value: 'CONTENT' },
            { label: 'Sale', value: 'SALE' },
            { label: 'Transaction', value: 'TRANSACTION' },
            { label: 'Partner', value: 'PARTNER' },
            { label: 'Partner Type', value: 'PARTNER_TYPE' },
            { label: 'Partner Income', value: 'PARTNER_INCOME' },
            { label: 'Earnings', value: 'EARNINGS' },
            { label: 'Lab Model', value: 'LAB_MODEL' },
            { label: 'School', value: 'SCHOOL' },
            { label: 'Class', value: 'CLASS' },
            { label: 'School User', value: 'SCHOOL_USER' },
            { label: 'Resources', value: 'RESOURCES' },
            { label: 'Course Order', value: 'COURSE_ORDER' },
            { label: 'Exam', value: 'EXAM' },
            { label: 'Student', value: 'STUDENT' },
            { label: 'Subscription', value: 'SUBSCRIPTION' },
            { label: 'Other Product', value: 'OTHER_PRODUCT' },
            { label: 'Registration', value: 'REGISTRATION' },
            { label: 'Student Certificate', value: 'STUDENT_CERTIFICATE' },
            { label: 'Bulk Certificate', value: 'BULK_CERTIFICATE' },
            { label: 'Grade', value: 'GRADE' },
            { label: 'Course Category', value: 'COURSE_CATEGORY' },
            { label: 'Session', value: 'SESSION' },
            { label: 'School Class', value: 'SCHOOL_CLASS' },
            { label: 'School Division', value: 'SCHOOL_DIVISION' },
          ],
          X = H('options');
        return (0, f.jsxs)(_.A, {
          children: [
            (0, f.jsx)(S.t, { title: 'Member Role CRUD' }),
            (0, f.jsxs)(p.A, {
              maxWidth: 'xl',
              children: [
                (0, f.jsx)(g.A, {
                  heading:
                    null !== I && void 0 !== I && I._id
                      ? 'Member Role Update'
                      : 'Member Role Create',
                  links: [
                    { name: 'Dashboard', href: R.f.dashboard.root },
                    {
                      name: 'Member Role',
                      href:
                        null === R.f ||
                        void 0 === R.f ||
                        null === (l = R.f.dashboard) ||
                        void 0 === l
                          ? void 0
                          : l.memberRole,
                    },
                    {
                      name:
                        null !== I && void 0 !== I && I._id
                          ? 'Member Role Update'
                          : 'Create Member Role',
                    },
                  ],
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, f.jsx)(u.A, {
                  sx: { px: 4, pb: 4, width: { xs: '85%', xl: '90%' } },
                  children: (0, f.jsx)(E.Ay, {
                    methods: P,
                    onSubmit: z,
                    children: (0, f.jsxs)(c.A, {
                      spacing: 3,
                      sx: { pt: 3 },
                      className: 'memberRole',
                      children: [
                        (0, f.jsxs)(m.Ay, {
                          container: !0,
                          spacing: 1.5,
                          children: [
                            (0, f.jsx)(m.Ay, {
                              item: !0,
                              xs: 12,
                              children: (0, f.jsx)(E.o3, {
                                name: 'title',
                                required: !0,
                                size: 'medium',
                                label: 'Title',
                                placeholder: 'Enter Member Role Title',
                              }),
                            }),
                            (0, f.jsx)(m.Ay, {
                              item: !0,
                              xs: 12,
                              children: (0, f.jsx)(E.o3, {
                                name: 'description',
                                label: 'Description',
                                placeholder: 'Enter Description',
                                multiline: !0,
                                rows: 4,
                              }),
                            }),
                          ],
                        }),
                        (0, f.jsxs)(v.A, {
                          variant: 'subtitle2',
                          sx: { mt: 0 },
                          children: ['Permissions', (0, f.jsx)(b.A, { sx: { mt: 1 } })],
                        }),
                        (0, f.jsxs)(m.Ay, {
                          container: !0,
                          spacing: 2,
                          children: [
                            null === Y || void 0 === Y
                              ? void 0
                              : Y.map((e, l) => {
                                  const i = X.map((e, i) => i !== l && e.module).filter(Boolean),
                                    o = V.filter((e) => !i.includes(e.value));
                                  return (0, f.jsx)(
                                    m.Ay,
                                    {
                                      item: !0,
                                      xs: 12,
                                      sm: 6,
                                      md: 4,
                                      lg: 3,
                                      children: (0, f.jsxs)(u.A, {
                                        sx: {
                                          p: 2,
                                          position: 'relative',
                                          backgroundColor: 'rgb(245, 245, 245)',
                                          height: '100%',
                                          minHeight: '175px',
                                        },
                                        children: [
                                          (0, f.jsxs)(c.A, {
                                            children: [
                                              (0, f.jsx)(E.tX, {
                                                required: !0,
                                                name: `options[${l}].module`,
                                                label: 'Module',
                                                size: 'small',
                                                children: o.map((e) =>
                                                  (0, f.jsx)(
                                                    x.A,
                                                    { value: e.value, children: e.label },
                                                    e.value
                                                  )
                                                ),
                                              }),
                                              (0, f.jsx)(c.A, {
                                                direction: 'row',
                                                gap: 8,
                                                mt: 1,
                                                children: (0, f.jsxs)(c.A, {
                                                  flexDirection: 'row',
                                                  flexWrap: 'wrap',
                                                  alignItems: 'center',
                                                  justifyContent: 'space-between',
                                                  spacing: 0.5,
                                                  children: [
                                                    (0, f.jsx)(E.SF, {
                                                      label: 'View all list',
                                                      disabled: !0,
                                                      name: `options[${l}].is_list_read_option_allowed`,
                                                    }),
                                                    (0, f.jsx)(E.SF, {
                                                      label: 'Create',
                                                      name: `options[${l}].is_create_option_allowed`,
                                                    }),
                                                    (0, f.jsx)(E.SF, {
                                                      label: 'Update',
                                                      name: `options[${l}].is_update_option_allowed`,
                                                    }),
                                                    (0, f.jsx)(E.SF, {
                                                      label: 'Delete',
                                                      name: `options[${l}].is_delete_option_allowed`,
                                                    }),
                                                    (0, f.jsx)(E.SF, {
                                                      label: 'View single',
                                                      name: `options[${l}].is_details_read_option_allowed`,
                                                    }),
                                                  ],
                                                }),
                                              }),
                                            ],
                                          }),
                                          (0, f.jsx)(_.A, {
                                            sx: { position: 'absolute', right: 8, bottom: 8 },
                                            children: (0, f.jsx)(h.A, {
                                              title: 'Delete Permission',
                                              children: (0, f.jsx)(A.A, {
                                                onClick: () =>
                                                  ((e) => {
                                                    q(e);
                                                  })(l),
                                                color: 'error',
                                                sx: {
                                                  width: 30,
                                                  height: 30,
                                                  border: '.5px solid #e5e5e5',
                                                },
                                                children: (0, f.jsx)(C.A, {
                                                  icon: 'solar:trash-bin-trash-bold',
                                                }),
                                              }),
                                            }),
                                          }),
                                        ],
                                      }),
                                    },
                                    e.id
                                  );
                                }),
                            X.length < V.length &&
                              (0, f.jsx)(m.Ay, {
                                item: !0,
                                xs: 12,
                                sm: 6,
                                md: 4,
                                lg: 3,
                                children: (0, f.jsx)(_.A, {
                                  onClick: () => {
                                    B({
                                      module: '',
                                      is_create_option_allowed: !1,
                                      is_list_read_option_allowed: !0,
                                      is_update_option_allowed: !1,
                                      is_details_read_option_allowed: !1,
                                      is_delete_option_allowed: !1,
                                    });
                                  },
                                  sx: {
                                    p: 5,
                                    height: '100%',
                                    minHeight: '188px',
                                    outline: 'none',
                                    borderRadius: '16px',
                                    cursor: 'pointer',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    bgcolor: (e) => (0, w.X4)(e.palette.grey[500], 0.08),
                                    border: (e) =>
                                      `1px dashed ${(0, w.X4)(e.palette.grey[500], 0.2)}`,
                                    transition: (e) => e.transitions.create(['opacity', 'padding']),
                                    '&:hover': { opacity: 0.72 },
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  },
                                  children: (0, f.jsxs)(c.A, {
                                    spacing: 0.5,
                                    alignItems: 'center',
                                    sx: { color: 'text.disabled' },
                                    children: [
                                      (0, f.jsx)(C.A, { icon: 'eva:plus-fill', width: 40 }),
                                      (0, f.jsx)(v.A, {
                                        variant: 'body2',
                                        children: 'Add Permission',
                                      }),
                                    ],
                                  }),
                                }),
                              }),
                          ],
                        }),
                        (0, f.jsx)(b.A, {}),
                        (0, f.jsx)(c.A, {
                          direction: 'row',
                          justifyContent: 'end',
                          mx: 2,
                          my: 2,
                          children: (0, f.jsx)(r.A, {
                            type: 'submit',
                            variant: 'contained',
                            size: 'small',
                            loading: G || y,
                            sx: {
                              ml: 2,
                              color: 'white',
                              width: '106px',
                              backgroundColor: '#FDA92D',
                              '&:hover': { backgroundColor: '#e6951e' },
                            },
                            children: 'Save',
                          }),
                        }),
                      ],
                    }),
                  }),
                }),
              ],
            }),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=7375.fee335d2.chunk.js.map
