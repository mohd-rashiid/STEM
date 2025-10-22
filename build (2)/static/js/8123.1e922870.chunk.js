'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [8123],
  {
    78123: (e, r, l) => {
      l.r(r), l.d(r, { default: () => k });
      var o = l(65043),
        t = l(79456),
        n = l(49633),
        i = l(19252),
        s = l(59229),
        a = l(30743),
        d = l(76517),
        c = l(74600),
        u = l(67784),
        h = l(51787),
        x = l(97334),
        v = l(96446),
        p = l(81557),
        m = l(76196),
        f = l(77804),
        g = l(7805),
        A = l(70074),
        j = l(29070),
        _ = l(33546),
        b = l(90846),
        w = l(70579);
      function k() {
        const e = (0, t.wA)(),
          r = (0, j.Mp)(),
          l = (0, g.K2)({ defaultOrderBy: 'createdAt' }),
          k = (0, s.C)(),
          { loading: C, resources: y } = (0, t.d4)((e) => ({
            loading: e.resource.loading,
            resources: e.resource.resources,
          })),
          F = sessionStorage.getItem('rowsPerPage_resource'),
          [S, D] = (0, o.useState)(),
          [M, P] = (0, o.useState)([]),
          [H, z] = (0, o.useState)(1),
          N = null === y || void 0 === y ? void 0 : y.total,
          E = Math.ceil(N / 10);
        (0, o.useEffect)(() => {
          const r = { page: l.page + 1, search: S || '', limit: F || l.rowsPerPage, dispatch: e };
          e((0, d.dD)(r));
        }, [e, S, l.page, l.rowsPerPage, F]),
          (0, o.useEffect)(() => {
            P(null === y || void 0 === y ? void 0 : y.resources);
          }, [y]);
        return (0, w.jsxs)(w.Fragment, {
          children: [
            (0, w.jsx)(a.t, { title: 'Resource' }),
            (0, w.jsxs)(i.A, {
              maxWidth: !r.themeStretch && 'xl',
              children: [
                (0, w.jsx)(c.A, {
                  mt: 3,
                  children: (0, w.jsx)(u.A, {
                    fullWidth: !0,
                    className: 'small-select',
                    onChange: (e) => D(e.target.value),
                    placeholder: 'Search resource',
                    sx: { width: '30%' },
                    InputProps: {
                      startAdornment: (0, w.jsx)(h.A, {
                        position: 'start',
                        children: (0, w.jsx)(f.A, {
                          icon: 'eva:search-fill',
                          sx: { color: 'text.disabled' },
                        }),
                      }),
                    },
                  }),
                }),
                C
                  ? (0, w.jsx)(x.A, {
                      size: 35,
                      color: 'inherit',
                      sx: { display: 'flex', m: 'auto', mt: 1 },
                    })
                  : (0, w.jsx)(v.A, {
                      gap: 3,
                      display: 'grid',
                      mt: 2,
                      gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(5, 1fr)',
                        lg: 'repeat(6, 1fr)',
                      },
                      children: (M || []).map((e, r) => (0, w.jsx)(b.A, { folder: e, index: r })),
                    }),
                (null === y || void 0 === y ? void 0 : y.total) <= 0 &&
                  (0, w.jsx)(_.A, { filled: !0, title: 'No Data', sx: { py: 10 } }),
                (null === y || void 0 === y ? void 0 : y.total) > 10 &&
                  (0, w.jsx)(p.A, {
                    onChange: (e, r) => z(r),
                    count: E,
                    defaultValue: H,
                    sx: { mt: 2, [`& .${m.A.ul}`]: { justifyContent: 'center' } },
                  }),
              ],
            }),
            (0, w.jsx)(A.T, {
              open: k.value,
              onClose: k.onFalse,
              title: 'Delete',
              content: (0, w.jsxs)(w.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, w.jsxs)('strong', { children: [' ', l.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, w.jsx)(n.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  k.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
    },
    90846: (e, r, l) => {
      l.d(r, { A: () => V });
      var o = l(96446),
        t = l(8555),
        n = l(74600),
        i = l(49633),
        s = l(60587),
        a = l(39336),
        d = l(94814),
        c = l(71716),
        u = l(90555),
        h = l(41132),
        x = l(77739),
        v = l(88446),
        p = l(94496),
        m = l(49161),
        f = l(98587),
        g = l(58168),
        A = l(65043),
        j = (l(30805), l(58387)),
        _ = l(98610),
        b = l(34535),
        w = l(98206),
        k = l(15294),
        C = l(86826),
        y = l(70579);
      const F = [
          'children',
          'className',
          'component',
          'componentsProps',
          'max',
          'renderSurplus',
          'slotProps',
          'spacing',
          'total',
          'variant',
        ],
        S = { small: -16, medium: null },
        D = (0, b.Ay)('div', {
          name: 'MuiAvatarGroup',
          slot: 'Root',
          overridesResolver: (e, r) => (0, g.A)({ [`& .${C.A.avatar}`]: r.avatar }, r.root),
        })((e) => {
          let { theme: r, ownerState: l } = e;
          const o = l.spacing && void 0 !== S[l.spacing] ? S[l.spacing] : -l.spacing;
          return {
            [`& .${k.A.root}`]: {
              border: `2px solid ${(r.vars || r).palette.background.default}`,
              boxSizing: 'content-box',
              marginLeft: null != o ? o : -8,
              '&:last-child': { marginLeft: 0 },
            },
            display: 'flex',
            flexDirection: 'row-reverse',
          };
        }),
        M = A.forwardRef(function (e, r) {
          var l;
          const o = (0, w.b)({ props: e, name: 'MuiAvatarGroup' }),
            {
              children: t,
              className: n,
              component: i = 'div',
              componentsProps: a = {},
              max: d = 5,
              renderSurplus: c,
              slotProps: u = {},
              spacing: h = 'medium',
              total: x,
              variant: v = 'circular',
            } = o,
            p = (0, f.A)(o, F);
          let m = d < 2 ? 2 : d;
          const b = (0, g.A)({}, o, { max: d, spacing: h, component: i, variant: v }),
            k = ((e) => {
              const { classes: r } = e;
              return (0, _.A)({ root: ['root'], avatar: ['avatar'] }, C.n, r);
            })(b),
            S = A.Children.toArray(t).filter((e) => A.isValidElement(e)),
            M = x || S.length;
          M === m && (m += 1), (m = Math.min(M + 1, m));
          const P = Math.min(S.length, m - 1),
            H = Math.max(M - m, M - P, 0),
            z = c ? c(H) : `+${H}`,
            N = null != (l = u.additionalAvatar) ? l : a.additionalAvatar;
          return (0, y.jsxs)(
            D,
            (0, g.A)({ as: i, ownerState: b, className: (0, j.A)(k.root, n), ref: r }, p, {
              children: [
                H
                  ? (0, y.jsx)(
                      s.A,
                      (0, g.A)({ variant: v }, N, {
                        className: (0, j.A)(k.avatar, null == N ? void 0 : N.className),
                        children: z,
                      })
                    )
                  : null,
                S.slice(0, P)
                  .reverse()
                  .map((e) =>
                    A.cloneElement(e, {
                      className: (0, j.A)(e.props.className, k.avatar),
                      variant: e.props.variant || v,
                    })
                  ),
              ],
            })
          );
        });
      var P = l(59229),
        H = l(13877),
        z = l(77804),
        N = l(86994),
        E = l(70074),
        R = l(40846);
      function V(e) {
        var r, l, f, g, A, j, _, b, w;
        let {
          folder: k,
          selected: F,
          onSelect: S,
          onDeleteRow: D,
          onEditRow: V,
          sx: L,
          isDeleteAllowed: $,
          isUpdateAllowed: B,
          ...I
        } = e;
        const T = (0, P.C)(),
          W = (0, R.f)(),
          O = (0, P.C)(),
          { role: G } = (0, H.B)(),
          U = (0, y.jsx)(n.A, {
            direction: 'row',
            alignItems: 'center',
            sx: { top: 8, right: 8, position: 'absolute' },
            children:
              'super_admin' === G || 'member' === G
                ? (0, y.jsxs)(y.Fragment, {
                    children: [
                      (null === k || void 0 === k ? void 0 : k.is_external_url) &&
                        (0, y.jsx)(x.A, {
                          title: 'View',
                          children: (0, y.jsxs)('a', {
                            href: null === k || void 0 === k ? void 0 : k.external_url,
                            target: '_blank',
                            rel: 'noreferrer',
                            children: [
                              (0, y.jsx)(u.A, {
                                fontSize: 'medium',
                                sx: { color: 'black', mt: 0.5 },
                              }),
                              ' ',
                            ],
                          }),
                        }),
                      (0, y.jsx)(c.A, {
                        color: W.open ? 'inherit' : 'default',
                        onClick: W.onOpen,
                        children: (0, y.jsx)(z.A, { icon: 'eva:more-vertical-fill' }),
                      }),
                    ],
                  })
                : (0, y.jsx)(x.A, {
                    title: null !== k && void 0 !== k && k.is_external_url ? 'View' : 'Download',
                    children:
                      null !== k && void 0 !== k && k.is_external_url
                        ? (0, y.jsxs)(v.A, {
                            href: null === k || void 0 === k ? void 0 : k.external_url,
                            target: '_blank',
                            rel: 'noreferrer',
                            sx: {
                              display: 'flex',
                              alignItems: 'center',
                              textDecoration: 'underline',
                              color: '#1A447B',
                              fontSize: '12px',
                              fontWeight: 400,
                              '&:hover': { textDecoration: 'underline' },
                            },
                            children: [
                              (0, y.jsx)(p.A, {
                                component: 'span',
                                sx: { marginRight: 1, mt: 1, textDecoration: 'inherit' },
                                children: 'Open Link',
                              }),
                              (0, y.jsx)(u.A, {
                                fontSize: 'medium',
                                sx: { mt: 1, color: '#637381' },
                              }),
                            ],
                          })
                        : (0, y.jsx)('a', {
                            href:
                              null === k ||
                              void 0 === k ||
                              null === (r = k.file_url) ||
                              void 0 === r
                                ? void 0
                                : r.url,
                            target: '_blank',
                            rel: 'noreferrer',
                            style: { textDecoration: 'none', color: 'black' },
                            children: (0, y.jsx)(c.A, {
                              color: 'inherit',
                              sx: {
                                backgroundColor: '#F0F6FF',
                                '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.08)' },
                              },
                              children: (0, y.jsx)(z.A, {
                                icon: 'material-symbols:download-sharp',
                                sx: { width: 30, height: 30 },
                              }),
                            }),
                          }),
                  }),
          }),
          Y = (0, y.jsxs)(y.Fragment, {
            children: [
              'video' === (null === k || void 0 === k ? void 0 : k.file_type) &&
                (0, y.jsx)('a', {
                  href:
                    null === k || void 0 === k || null === (l = k.file_url) || void 0 === l
                      ? void 0
                      : l.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, y.jsx)(o.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_video.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'pdf' === (null === k || void 0 === k ? void 0 : k.file_type) &&
                (0, y.jsx)('a', {
                  href:
                    null === k || void 0 === k || null === (f = k.file_url) || void 0 === f
                      ? void 0
                      : f.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, y.jsx)(o.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_pdf.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'image' === (null === k || void 0 === k ? void 0 : k.file_type) &&
                (0, y.jsx)('a', {
                  href:
                    null === k || void 0 === k || null === (g = k.file_url) || void 0 === g
                      ? void 0
                      : g.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, y.jsx)(o.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_img.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'audio' === (null === k || void 0 === k ? void 0 : k.file_type) &&
                (0, y.jsx)('a', {
                  href:
                    null === k || void 0 === k || null === (A = k.file_url) || void 0 === A
                      ? void 0
                      : A.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, y.jsx)(o.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_audio.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'general' === (null === k || void 0 === k ? void 0 : k.file_type) &&
                (0, y.jsx)('a', {
                  href:
                    null === k || void 0 === k || null === (j = k.file_url) || void 0 === j
                      ? void 0
                      : j.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, y.jsx)(o.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_document.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              !(null !== k && void 0 !== k && k.file_type) &&
                (0, y.jsx)(x.A, {
                  title: null === k || void 0 === k ? void 0 : k.external_url,
                  children:
                    null !== k && void 0 !== k && k.external_url
                      ? (0, y.jsx)('a', {
                          href: null === k || void 0 === k ? void 0 : k.external_url,
                          target: '_blank',
                          rel: 'noreferrer',
                          children: (0, y.jsx)(m.A, {
                            sx: { width: 36, height: 36, color: '#3F51B5' },
                          }),
                        })
                      : (0, y.jsx)(m.A, { sx: { width: 36, height: 36, color: '#3F51B5' } }),
                }),
            ],
          }),
          K = (0, y.jsx)(N.A, { variant: 'subtitle1', line: 2, children: k.title }),
          q = (0, y.jsx)(M, {
            max: 3,
            sx: {
              [`& .${C.A.avatar}`]: { width: 24, height: 24, '&:first-of-type': { fontSize: 12 } },
            },
            children:
              null === (_ = k.shared) || void 0 === _
                ? void 0
                : _.map((e) => (0, y.jsx)(s.A, { alt: e.name, src: e.avatarUrl }, e.id)),
          });
        return (0, y.jsxs)(y.Fragment, {
          children: [
            (0, y.jsxs)(n.A, {
              component: t.A,
              variant: 'outlined',
              spacing: 1,
              alignItems: 'flex-start',
              sx: {
                p: 2.5,
                maxWidth: 222,
                borderRadius: 2,
                bgcolor: '#FFFFFF',
                cursor: 'pointer',
                position: 'relative',
                ...((T.value || F) && {
                  bgcolor: 'background.paper',
                  boxShadow: (e) => e.customShadows.z20,
                }),
                ...L,
              },
              ...I,
              children: [
                (0, y.jsx)(o.A, { onMouseEnter: T.onTrue, onMouseLeave: T.onFalse, children: Y }),
                U,
                K,
                !(
                  null === k ||
                  void 0 === k ||
                  null === (b = k.shared) ||
                  void 0 === b ||
                  !b.length
                ) && q,
              ],
            }),
            (0, y.jsxs)(R.A, {
              open: W.open,
              onClose: W.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: [
                !(null !== k && void 0 !== k && k.is_external_url) &&
                  (0, y.jsx)('a', {
                    href:
                      null === k || void 0 === k || null === (w = k.file_url) || void 0 === w
                        ? void 0
                        : w.url,
                    target: '_blank',
                    rel: 'noreferrer',
                    style: { textDecoration: 'none', color: 'black' },
                    children: (0, y.jsxs)(d.A, { children: [(0, y.jsx)(h.A, {}), 'Download'] }),
                  }),
                (0, y.jsx)(x.A, {
                  title: B ? 'Edit' : "You don't have permission",
                  children: (0, y.jsx)('span', {
                    children: (0, y.jsxs)(d.A, {
                      disabled: !B,
                      onClick: () => {
                        W.onClose(), V();
                      },
                      children: [(0, y.jsx)(z.A, { icon: 'solar:pen-bold' }), 'Edit'],
                    }),
                  }),
                }),
                (0, y.jsx)(a.A, { sx: { borderStyle: 'dashed' } }),
                (0, y.jsx)(x.A, {
                  title: $ ? 'Delete' : "You don't have permission",
                  children: (0, y.jsx)('span', {
                    children: (0, y.jsxs)(d.A, {
                      disabled: !$,
                      onClick: () => {
                        D(), W.onClose();
                      },
                      sx: { color: 'error.main' },
                      children: [(0, y.jsx)(z.A, { icon: 'solar:trash-bin-trash-bold' }), 'Delete'],
                    }),
                  }),
                }),
              ],
            }),
            (0, y.jsx)(E.T, {
              open: O.value,
              onClose: O.onFalse,
              title: 'Delete',
              content: 'Are you sure want to delete?',
              action: (0, y.jsx)(i.A, { variant: 'contained', color: 'error', children: 'Delete' }),
            }),
          ],
        });
      }
    },
    49161: (e, r, l) => {
      var o = l(24994);
      r.A = void 0;
      var t = o(l(40039)),
        n = l(70579);
      r.A = (0, t.default)(
        (0, n.jsx)('path', {
          d: 'M2 12.5C2 9.46 4.46 7 7.5 7H18c2.21 0 4 1.79 4 4s-1.79 4-4 4H9.5C8.12 15 7 13.88 7 12.5S8.12 10 9.5 10H17v2H9.41c-.55 0-.55 1 0 1H18c1.1 0 2-.9 2-2s-.9-2-2-2H7.5C5.57 9 4 10.57 4 12.5S5.57 16 7.5 16H17v2H7.5C4.46 18 2 15.54 2 12.5',
        }),
        'Attachment'
      );
    },
    90555: (e, r, l) => {
      var o = l(24994);
      r.A = void 0;
      var t = o(l(40039)),
        n = l(70579);
      r.A = (0, t.default)(
        (0, n.jsx)('path', {
          d: 'M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3z',
        }),
        'Launch'
      );
    },
  },
]);
//# sourceMappingURL=8123.1e922870.chunk.js.map
