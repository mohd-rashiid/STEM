'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [1242],
  {
    81242: (e, l, o) => {
      o.r(l), o.d(l, { default: () => V });
      var t = o(65043),
        s = o(79456),
        a = o(12110),
        i = o(74600),
        r = o(49633),
        n = o(19252),
        d = o(22590),
        c = o(59229),
        u = o(73705),
        p = o(30743),
        v = o(76517),
        x = o(97334),
        h = o(96446),
        m = o(81557),
        b = o(76196),
        g = o(69805),
        A = o(77804),
        C = o(7805),
        j = o(70074),
        f = o(29070),
        S = o(83858),
        w = o(33546),
        y = o(90846),
        M = o(95073),
        L = o(50402),
        P = o(84575),
        R = o(94814),
        k = o(67784),
        D = o(29013),
        F = o(90310),
        O = o(40360),
        E = o(45376),
        I = o(51787),
        T = o(1427),
        _ = o(73329),
        N = o(16236),
        z = o(40846),
        U = o(70579);
      function H(e) {
        let {
          filters: l,
          onFilters: o,
          setSelectedLabModelId: a,
          selectedLabModelId: r,
          isSearchAvailable: n,
          dateFilter: d,
          saleStatus: c,
          setSaleStatus: u,
          selectedLabModel: p,
          setSelectedLabModel: v,
          setSelectedCourse: x,
          setSelectedExam: m,
          category: b,
          setCategory: g,
          setSlectedFiletype: C,
          resourcesCount: j,
          setPageResource: f,
        } = e;
        const S = (0, z.f)(),
          w = (0, s.wA)(),
          y = (0, P.u)(),
          { labModelList: M, courseList: L } = (0, s.d4)((e) => ({
            labModelList: e.labModel.labModel,
            courseList: e.Course.course,
          })),
          [H, V] = (0, t.useState)(''),
          [W, $] = (0, t.useState)(''),
          B = (0, t.useCallback)(
            (e) => {
              o('name', e.target.value);
            },
            [o]
          ),
          J = (e) => {
            $(e.target.value);
          },
          K = [
            { label: 'All', value: '' },
            ...((null === M || void 0 === M ? void 0 : M.labModels) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ];
        (0, t.useEffect)(() => {
          const e = { page: 1, search: W, limit: 10, dispatch: w };
          w((0, _.mf)(e));
        }, [w, W]),
          (0, t.useEffect)(() => {
            const e = { page: 1, search: H, dispatch: w, limit: 10 };
            w((0, T.OM)(e));
          }, [w, H]);
        const X = [
            { label: 'All', value: '' },
            ...((null === L || void 0 === L ? void 0 : L.courses) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          q = (e) => {
            V(e.target.value);
          },
          G = [
            {
              value: '',
              label: 'All',
              color: 'default',
              count: (null === j || void 0 === j ? void 0 : j.allCount) || 0,
            },
            {
              value: 'school',
              label: 'School',
              color: 'info',
              count: (null === j || void 0 === j ? void 0 : j.schoolResourcesCount) || 0,
            },
            {
              value: 'course',
              label: 'Course',
              color: 'success',
              count: (null === j || void 0 === j ? void 0 : j.courseResourcesCount) || 0,
            },
            {
              value: 'learning_center',
              label: 'Learning Center',
              color: 'error',
              count: (null === j || void 0 === j ? void 0 : j.learningCenterResourcesCount) || 0,
            },
          ];
        return (0, U.jsxs)(U.Fragment, {
          children: [
            (0, U.jsxs)(i.A, {
              spacing: 2,
              m: 2,
              direction: 'row',
              children: [
                n &&
                  (0, U.jsx)(k.A, {
                    fullWidth: !0,
                    size: 'small',
                    className: 'small-select',
                    value: l.name,
                    onChange: B,
                    placeholder: 'Search resource',
                    sx: { width: '30%' },
                    InputProps: {
                      startAdornment: (0, U.jsx)(I.A, {
                        position: 'start',
                        children: (0, U.jsx)(A.A, {
                          icon: 'eva:search-fill',
                          sx: { color: 'text.disabled' },
                        }),
                      }),
                    },
                  }),
                'school' === b &&
                  (0, U.jsx)(E.A, {
                    id: 'labModel-select-demo',
                    sx: { width: 300 },
                    size: 'small',
                    options: K,
                    autoHighlight: !0,
                    getOptionLabel: (e) => e.label,
                    onChange: (e, l) => {
                      v({
                        value: (null === l || void 0 === l ? void 0 : l.value) || '',
                        label: (null === l || void 0 === l ? void 0 : l.label) || '',
                      }),
                        f(1);
                    },
                    className: 'small-select',
                    renderOption: (e, l) =>
                      (0, U.jsx)(h.A, {
                        component: 'li',
                        sx: { '& > img': { mr: 2, flexShrink: 0 } },
                        ...e,
                        children: l.label,
                      }),
                    renderInput: (e) =>
                      (0, U.jsx)(k.A, {
                        ...e,
                        label: 'Lab Model',
                        onChange: J,
                        inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                      }),
                  }),
                'course' === b &&
                  (0, U.jsx)(E.A, {
                    id: 'partnerType-select-demo',
                    sx: { width: 300 },
                    options: X,
                    autoHighlight: !0,
                    size: 'small',
                    className: 'small-select',
                    getOptionLabel: (e) => e.label,
                    onChange: (e, l) => {
                      x({
                        value: (null === l || void 0 === l ? void 0 : l.value) || '',
                        label: (null === l || void 0 === l ? void 0 : l.label) || '',
                      }),
                        f(1);
                    },
                    renderOption: (e, l) =>
                      (0, U.jsx)(h.A, {
                        component: 'li',
                        sx: { '& > img': { mr: 2, flexShrink: 0 } },
                        ...e,
                        children: l.label,
                      }),
                    renderInput: (e) =>
                      (0, U.jsx)(k.A, {
                        ...e,
                        label: 'Course ',
                        onChange: q,
                        inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                      }),
                  }),
                (0, U.jsx)(E.A, {
                  id: 'partnerType-select-demo',
                  sx: { width: 300 },
                  options: [
                    { label: 'All', value: '' },
                    { label: 'Video', value: 'video' },
                    { label: 'Pdf', value: 'pdf' },
                    { label: 'Software', value: 'software' },
                    { label: 'Other', value: 'other' },
                  ],
                  autoHighlight: !0,
                  size: 'small',
                  className: 'small-select',
                  getOptionLabel: (e) => e.label,
                  onChange: (e, l) => {
                    C({
                      value: (null === l || void 0 === l ? void 0 : l.value) || '',
                      label: (null === l || void 0 === l ? void 0 : l.label) || '',
                    }),
                      f(1);
                  },
                  renderOption: (e, l) =>
                    (0, U.jsx)(h.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: l.label,
                    }),
                  renderInput: (e) =>
                    (0, U.jsx)(k.A, {
                      ...e,
                      label: 'File Type ',
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
              ],
            }),
            (0, U.jsx)(i.A, {
              children: (0, U.jsx)(D.A, {
                value: b,
                onChange: (e, l) => {
                  g(l);
                },
                sx: {
                  px: 2.5,
                  boxShadow: `inset 0 -2px 0 0 ${(0, F.X4)(y.palette.grey[500], 0.08)}`,
                },
                children:
                  null === G || void 0 === G
                    ? void 0
                    : G.map((e) =>
                        (0, U.jsx)(
                          O.A,
                          {
                            value: e.value,
                            label: e.label,
                            iconPosition: 'end',
                            icon: (0, U.jsx)(N.A, { color: e.color, children: e.count }),
                          },
                          e.value
                        )
                      ),
              }),
            }),
            (0, U.jsxs)(z.A, {
              open: S.open,
              onClose: S.onClose,
              arrow: 'right-top',
              sx: { width: 140 },
              children: [
                (0, U.jsxs)(R.A, {
                  onClick: () => {
                    S.onClose();
                  },
                  children: [(0, U.jsx)(A.A, { icon: 'solar:printer-minimalistic-bold' }), 'Print'],
                }),
                (0, U.jsxs)(R.A, {
                  onClick: () => {
                    S.onClose();
                  },
                  children: [(0, U.jsx)(A.A, { icon: 'solar:import-bold' }), 'Import'],
                }),
                (0, U.jsxs)(R.A, {
                  onClick: () => {
                    S.onClose();
                  },
                  children: [(0, U.jsx)(A.A, { icon: 'solar:export-bold' }), 'Export'],
                }),
              ],
            }),
          ],
        });
      }
      function V() {
        const e = (0, s.wA)(),
          l = (0, f.Mp)(),
          o = (0, C.K2)({ defaultOrderBy: 'createdAt' }),
          P = (0, c.C)(),
          { isCreateAllowed: R, isDeleteAllowed: k, isUpdateAllowed: D } = (0, g.J)('RESOURCES'),
          [F, O] = (0, t.useState)(''),
          { loading: E, resources: I } = (0, s.d4)((e) => ({
            loading: e.resource.loading,
            resources: e.resource.resources,
          })),
          T = sessionStorage.getItem('rowsPerPage_resource'),
          [_, N] = (0, t.useState)(!1),
          [z, V] = (0, t.useState)(!1),
          [W, $] = (0, t.useState)({}),
          [B, J] = (0, t.useState)(''),
          [K, X] = (0, t.useState)(''),
          [q, G] = (0, t.useState)(),
          [Q, Y] = (0, t.useState)({ from: '', to: '' }),
          [Z, ee] = (0, t.useState)(''),
          [le, oe] = (0, t.useState)([]),
          [te, se] = (0, t.useState)(1),
          ae = null === I || void 0 === I ? void 0 : I.total,
          ie = Math.ceil(ae / 18),
          re = [
            { id: '', label: 'No.' },
            { id: 'createDate', label: 'Date' },
            { id: 'title', label: 'Title' },
            { id: 'category', label: 'Category' },
            { id: 'description', label: 'Description' },
            { id: '', label: '' },
          ];
        'school' === B && re.splice(4, 0, { id: 'labModel', label: 'Lab Model' }),
          'course' === B && re.splice(4, 0, { id: 'course', label: 'Course' }),
          'exam' === B && re.splice(4, 0, { id: 'exam', label: 'Exam' }),
          (0, t.useEffect)(() => {
            let l;
            K && (l = K.value.toUpperCase());
            const o = {
              page: te,
              search: q || '',
              limit: 18,
              dispatch: e,
              category: B,
              fileType: l,
              labModel: null === Z || void 0 === Z ? void 0 : Z.value,
              course: null === F || void 0 === F ? void 0 : F.value,
            };
            e((0, v.dD)(o));
          }, [
            e,
            q,
            te,
            o.rowsPerPage,
            T,
            B,
            K,
            null === Z || void 0 === Z ? void 0 : Z.value,
            null === F || void 0 === F ? void 0 : F.value,
          ]),
          (0, t.useEffect)(() => {
            oe(null === I || void 0 === I ? void 0 : I.resources);
          }, [I]),
          console.log('resorstas ta ble data');
        const ne = (0, u.dS)(Q.from, Q.to),
          de = () => {
            V(!1);
          };
        return (0, U.jsxs)(U.Fragment, {
          children: [
            (0, U.jsx)(p.t, { title: 'Resource' }),
            _ &&
              (0, U.jsx)(M.A, {
                setOpen: N,
                open: _,
                isUpdate: W,
                setResourceData: $,
                setCategory: J,
              }),
            (0, U.jsx)(L.A, {
              onConfirmClick: () => {
                const l = {
                  dispatch: e,
                  resourceId: null === W || void 0 === W ? void 0 : W._id,
                  handleCloseDeleteDialog: de,
                };
                e((0, v.o8)(l));
              },
              setOpen: V,
              open: z,
              title: 'Resource',
            }),
            (0, U.jsxs)(n.A, {
              maxWidth: !l.themeStretch && 'xl',
              children: [
                (0, U.jsx)(S.A, {
                  heading: 'Resources',
                  links: [{ name: 'Dashboard', href: d.f.dashboard.root }, { name: 'Resource' }],
                  action: (0, U.jsx)(i.A, {
                    flexDirection: 'row',
                    spacing: 2,
                    alignItems: 'center',
                    children:
                      R &&
                      (0, U.jsx)(r.A, {
                        onClick: () => N(!0),
                        variant: 'contained',
                        startIcon: (0, U.jsx)(A.A, { icon: 'mingcute:add-line' }),
                        children: 'Add Resource',
                      }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, U.jsx)(a.A, {
                  children: (0, U.jsx)(H, {
                    resourcesCount: null === I || void 0 === I ? void 0 : I.resourceSortCounts,
                    filters: 'all',
                    isSearchAvailable: !0,
                    selectedLabModel: Z,
                    setSelectedLabModel: ee,
                    setSelectedCourse: O,
                    onFilters: (e, l) => {
                      G(l), se(1);
                    },
                    dateError: ne,
                    dateFilter: { sate: Q, setSate: Y },
                    category: B,
                    setCategory: J,
                    setSlectedFiletype: X,
                    setPageResource: se,
                  }),
                }),
                E
                  ? (0, U.jsx)(x.A, {
                      size: 35,
                      color: 'inherit',
                      sx: { display: 'flex', m: 'auto', mt: 1 },
                    })
                  : (0, U.jsx)(h.A, {
                      gap: 3,
                      display: 'grid',
                      mt: 2,
                      gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(5, 1fr)',
                        lg: 'repeat(6, 1fr)',
                      },
                      children: (le || []).map((e, l) =>
                        (0, U.jsx)(y.A, {
                          isDeleteAllowed: k,
                          isUpdateAllowed: D,
                          folder: e,
                          index: l,
                          onEditRow: () => {
                            return (l = e), console.log('item', l), N(!0), void $(l);
                            var l;
                          },
                          onDeleteRow: () => ($(e), void V(!0)),
                        })
                      ),
                    }),
                (null === I || void 0 === I ? void 0 : I.total) <= 0 &&
                  (0, U.jsx)(w.A, { filled: !0, title: 'No Resources', sx: { py: 6 } }),
                (null === I || void 0 === I ? void 0 : I.total) > 18 &&
                  (0, U.jsx)(m.A, {
                    onChange: (e, l) => se(l),
                    count: ie,
                    defaultValue: te,
                    sx: { mt: 2, [`& .${b.A.ul}`]: { justifyContent: 'center' } },
                  }),
              ],
            }),
            (0, U.jsx)(j.T, {
              open: P.value,
              onClose: P.onFalse,
              title: 'Delete',
              content: (0, U.jsxs)(U.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, U.jsxs)('strong', { children: [' ', o.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, U.jsx)(r.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  P.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=1242.7a808267.chunk.js.map
