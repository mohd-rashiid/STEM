'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [9598],
  {
    49598: (e, t, s) => {
      s.r(t), s.d(t, { default: () => R });
      var l = s(65043),
        o = s(79456),
        a = s(49633),
        r = s(19252),
        i = s(22590),
        n = s(59229),
        d = s(30743),
        c = s(76517),
        u = s(67784),
        x = s(51787),
        p = s(97334),
        h = s(96446),
        m = s(81557),
        f = s(76196),
        g = s(77804),
        j = s(7805),
        v = s(70074),
        A = s(29070),
        b = s(83858),
        C = s(33546),
        D = s(90846),
        S = s(95073),
        y = s(50402),
        w = s(70579);
      function R() {
        const e = (0, o.wA)(),
          t = (0, A.Mp)(),
          s = (0, j.K2)({ defaultOrderBy: 'createdAt' }),
          R = (0, n.C)(),
          { loading: k, resources: E } = (0, o.d4)((e) => ({
            loading: e.resource.loading,
            resources: e.resource.resources,
          })),
          F = sessionStorage.getItem('rowsPerPage_resource'),
          [M, _] = (0, l.useState)(!1),
          [I, N] = (0, l.useState)(!1),
          [O, P] = (0, l.useState)({}),
          [T, W] = (0, l.useState)('school'),
          [z, B] = (0, l.useState)(),
          [K, L] = (0, l.useState)([]),
          [U, V] = (0, l.useState)(1),
          $ = null === E || void 0 === E ? void 0 : E.total,
          q = Math.ceil($ / 18),
          G = [
            { id: '', label: 'No.' },
            { id: 'createDate', label: 'Date' },
            { id: 'title', label: 'Title' },
            { id: 'category', label: 'Category' },
            { id: 'description', label: 'Description' },
            { id: '', label: '' },
          ];
        'school' === T && G.splice(4, 0, { id: 'labModel', label: 'Lab Model' }),
          'course' === T && G.splice(4, 0, { id: 'course', label: 'Course' }),
          'exam' === T && G.splice(4, 0, { id: 'exam', label: 'Exam' }),
          (0, l.useEffect)(() => {
            const t = { page: U, search: z || '', limit: 18, dispatch: e };
            e((0, c.dD)(t));
          }, [e, z, F, U]),
          (0, l.useEffect)(() => {
            L(null === E || void 0 === E ? void 0 : E.resources);
          }, [E]);
        const H = () => {
          N(!1);
        };
        return (0, w.jsxs)(w.Fragment, {
          children: [
            (0, w.jsx)(d.t, { title: 'Resource' }),
            M &&
              (0, w.jsx)(S.A, {
                setOpen: _,
                open: M,
                isUpdate: O,
                setResourceData: P,
                setCategory: W,
              }),
            (0, w.jsx)(y.A, {
              onConfirmClick: () => {
                const t = {
                  dispatch: e,
                  resourceId: null === O || void 0 === O ? void 0 : O._id,
                  handleCloseDeleteDialog: H,
                };
                e((0, c.o8)(t));
              },
              setOpen: N,
              open: I,
              title: 'Resource',
            }),
            (0, w.jsxs)(r.A, {
              maxWidth: !t.themeStretch && 'xl',
              children: [
                (0, w.jsx)(b.A, {
                  heading: 'Resources',
                  links: [{ name: 'Dashboard', href: i.f.dashboard.root }, { name: 'Resource' }],
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, w.jsx)(u.A, {
                  fullWidth: !0,
                  className: 'small-select',
                  onChange: (e) => B(e.target.value),
                  placeholder: 'Search resource',
                  sx: { width: '30%' },
                  InputProps: {
                    startAdornment: (0, w.jsx)(x.A, {
                      position: 'start',
                      children: (0, w.jsx)(g.A, {
                        icon: 'eva:search-fill',
                        sx: { color: 'text.disabled' },
                      }),
                    }),
                  },
                }),
                k
                  ? (0, w.jsx)(p.A, {
                      size: 35,
                      color: 'inherit',
                      sx: { display: 'flex', m: 'auto', mt: 1 },
                    })
                  : (0, w.jsx)(h.A, {
                      gap: 3,
                      display: 'grid',
                      mt: 2,
                      gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(5, 1fr)',
                        lg: 'repeat(6, 1fr)',
                      },
                      children: (K || []).map((e, t) =>
                        (0, w.jsx)(D.A, {
                          folder: e,
                          index: t,
                          onEditRow: () => {
                            return (t = e), _(!0), void P(t);
                            var t;
                          },
                          onDeleteRow: () => (P(e), void N(!0)),
                        })
                      ),
                    }),
                (null === E || void 0 === E ? void 0 : E.total) <= 0 &&
                  (0, w.jsx)(C.A, { filled: !0, title: 'No Resources', sx: { py: 10 } }),
                (null === E || void 0 === E ? void 0 : E.total) > 18 &&
                  (0, w.jsx)(m.A, {
                    onChange: (e, t) => V(t),
                    count: q,
                    defaultValue: U,
                    sx: { mt: 2, [`& .${f.A.ul}`]: { justifyContent: 'center' } },
                  }),
              ],
            }),
            (0, w.jsx)(v.T, {
              open: R.value,
              onClose: R.onFalse,
              title: 'Delete',
              content: (0, w.jsxs)(w.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, w.jsxs)('strong', { children: [' ', s.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, w.jsx)(a.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  R.onFalse();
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
//# sourceMappingURL=9598.f2522ca9.chunk.js.map
