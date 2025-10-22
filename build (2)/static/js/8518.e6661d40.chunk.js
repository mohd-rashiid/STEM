'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [8518],
  {
    48518: (e, l, o) => {
      o.r(l), o.d(l, { default: () => Q });
      var n = o(79456),
        i = o(65043),
        t = o(12110),
        s = o(71806),
        r = o(74600),
        a = o(49633),
        d = o(77739),
        c = o(19252),
        u = o(73460),
        x = o(71716),
        h = o(26240),
        v = o(90310),
        m = o(79650),
        p = o(67132),
        g = o(22590),
        j = o(59229),
        A = o(16236),
        b = o(73216),
        w = o(88446),
        f = o(29013),
        C = o(40360),
        S = o(68738),
        R = o(39652),
        P = o(8555),
        k = o(97334),
        y = o(30743),
        D = o(15691),
        F = o(77804),
        W = o(69600),
        I = o(94857),
        L = o(70074),
        M = o(29070),
        T = o(83858),
        _ = o(7805),
        z = o(94496),
        E = o(26487),
        $ = o(19042),
        B = o(38246),
        G = o(86994),
        U = o(40846),
        q = o(70579);
      function H(e) {
        let {
          row: l,
          selected: o,
          handleEditClick: i,
          index: t,
          page: s,
          rowsPerPage: a,
          loading: d,
          onChangeStatus: c,
        } = e;
        const { title: u, _id: h, is_active: v, options: m } = l,
          p = (0, n.wA)(),
          g = (0, j.C)(),
          A = (0, U.f)(),
          b = () => {
            g.onFalse();
          };
        return (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsxs)(S.A, {
              hover: !0,
              selected: o,
              children: [
                (0, q.jsx)(R.A, {
                  children: (0, q.jsx)(z.A, {
                    sx: { textTransform: 'capitalize', marginLeft: '5px' },
                    variant: 'caption',
                    children: (s - 1) * a + t + 1,
                  }),
                }),
                (0, q.jsx)(R.A, {
                  sx: {
                    maxWidth: '200px',
                    minWidth: '150px',
                    wordWrap: 'break-word',
                    whiteSpace: 'normal',
                    pr: 2,
                  },
                  children: (0, q.jsx)(G.A, {
                    line: 2,
                    children: (0, q.jsx)(z.A, { variant: 'caption', children: u || '--' }),
                  }),
                }),
                (0, q.jsx)(R.A, {
                  sx: {
                    maxWidth: '200px',
                    minWidth: '150px',
                    wordWrap: 'break-word',
                    whiteSpace: 'normal',
                    pr: 2,
                  },
                  children: (0, q.jsx)(r.A, {
                    direction: 'row',
                    spacing: 0.5,
                    flexWrap: 'wrap',
                    useFlexGap: !0,
                    rowGap: 1,
                    children:
                      null === m || void 0 === m
                        ? void 0
                        : m.map((e, l) => {
                            return (0, q.jsx)(
                              E.A,
                              {
                                label:
                                  ((o = e.module),
                                  o
                                    .toLowerCase()
                                    .replace(/_/g, ' ')
                                    .replace(/\b\w/g, (e) => e.toUpperCase())),
                                size: 'small',
                                variant: 'outlined',
                              },
                              l
                            );
                            var o;
                          }),
                  }),
                }),
                (0, q.jsx)(R.A, {
                  children: (0, q.jsxs)(r.A, {
                    direction: 'row',
                    alignItems: 'center',
                    children: [
                      (0, q.jsx)($.A, {
                        color: 'success',
                        checked: v,
                        onChange: (e) => c(h, e.target.checked),
                      }),
                      ' ',
                      (0, q.jsx)(z.A, { variant: 'caption', children: 'Active' }),
                    ],
                  }),
                }),
                (0, q.jsxs)(R.A, {
                  align: 'left',
                  sx: { px: 1 },
                  children: [
                    (0, q.jsx)(x.A, {
                      onClick: () => i(l),
                      sx: { color: 'gray', ml: 1 },
                      children: (0, q.jsx)(F.A, { icon: 'solar:pen-bold' }),
                    }),
                    (0, q.jsx)(x.A, {
                      onClick: () => {
                        g.onTrue(), A.onClose();
                      },
                      sx: { color: 'gray' },
                      children: (0, q.jsx)(F.A, {
                        icon: 'solar:trash-bin-trash-bold',
                        sx: { color: 'error.main' },
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, q.jsx)(L.T, {
              open: g.value,
              onClose: g.onFalse,
              title: 'Delete',
              content: `Are you sure want to delete '${u}' ?`,
              action: (0, q.jsx)(B.A, {
                variant: 'contained',
                loading: d,
                color: 'error',
                onClick: () =>
                  ((e) => {
                    const l = { memberRoleId: e, dispatch: p, handleCloseDeleteDialog: b };
                    p((0, D.qg)(l));
                  })(h),
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      var K = o(67784),
        N = o(51787);
      function O(e) {
        let { onFilters: l, isSearchAvailable: o } = e;
        const n = (0, i.useCallback)(
          (e) => {
            l('name', e.target.value);
          },
          [l]
        );
        return (0, q.jsx)(r.A, {
          spacing: 2,
          direction: { xs: 'column', md: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          sx: { p: 2.5 },
          children:
            o &&
            (0, q.jsx)(K.A, {
              fullWidth: !0,
              onChange: n,
              placeholder: 'Search a Member Role',
              size: 'small',
              InputProps: {
                startAdornment: (0, q.jsx)(N.A, {
                  position: 'start',
                  children: (0, q.jsx)(F.A, {
                    icon: 'eva:search-fill',
                    sx: { color: 'text.disabled' },
                  }),
                }),
              },
              sx: { maxWidth: 500, height: 40 },
            }),
        });
      }
      var V = o(96446),
        X = o(67902);
      function Z(e) {
        let { filters: l, onFilters: o, onResetFilters: n, results: i, ...t } = e;
        const s = (e) => {
          o(e);
        };
        return (0, q.jsxs)(r.A, {
          spacing: 1.5,
          ...t,
          children: [
            (0, q.jsxs)(V.A, {
              sx: { typography: 'body2' },
              children: [
                (0, q.jsx)('strong', { children: i }),
                (0, q.jsx)(V.A, {
                  component: 'span',
                  sx: { color: 'text.secondary', ml: 0.25 },
                  children: 'results found',
                }),
              ],
            }),
            (0, q.jsxs)(r.A, {
              flexGrow: 1,
              spacing: 1,
              direction: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              children: [
                null === l || void 0 === l
                  ? void 0
                  : l.map((e, l) => {
                      var o, n, i, t;
                      return (0, q.jsxs)(q.Fragment, {
                        children: [
                          (0, q.jsx)(q.Fragment, {
                            children:
                              'string' === typeof e.value &&
                              (0, q.jsx)(
                                J,
                                {
                                  label: `${null === e || void 0 === e ? void 0 : e.title}:`,
                                  children: (0, q.jsx)(E.A, {
                                    size: 'small',
                                    sx: { textTransform: 'capitalize' },
                                    label: null === e || void 0 === e ? void 0 : e.value,
                                    onDelete: () =>
                                      s(null === e || void 0 === e ? void 0 : e.title),
                                  }),
                                },
                                l
                              ),
                          }),
                          'Date' === e.title &&
                            (null === (o = e.value) || void 0 === o ? void 0 : o.from) &&
                            (null === (n = e.value) || void 0 === n ? void 0 : n.to) &&
                            (0, q.jsx)(
                              J,
                              {
                                label: `${e.title}:`,
                                children: (0, q.jsx)(E.A, {
                                  size: 'small',
                                  sx: { textTransform: 'capitalize' },
                                  label: (0, X.fT)(
                                    null === (i = e.value) || void 0 === i ? void 0 : i.from,
                                    null === (t = e.value) || void 0 === t ? void 0 : t.to
                                  ),
                                  onDelete: () => s(null === e || void 0 === e ? void 0 : e.title),
                                }),
                              },
                              l
                            ),
                        ],
                      });
                    }),
                (0, q.jsx)(a.A, {
                  color: 'error',
                  onClick: () => n('Reset'),
                  startIcon: (0, q.jsx)(F.A, { icon: 'solar:trash-bin-trash-bold' }),
                  children: 'Clear',
                }),
              ],
            }),
          ],
        });
      }
      function J(e) {
        let { label: l, children: o, sx: n, ...i } = e;
        return (0, q.jsxs)(r.A, {
          component: P.A,
          variant: 'outlined',
          spacing: 1,
          direction: 'row',
          sx: { p: 1, borderRadius: 1, overflow: 'hidden', borderStyle: 'dashed', ...n },
          ...i,
          children: [
            (0, q.jsx)(V.A, { component: 'span', sx: { typography: 'subtitle2' }, children: l }),
            (0, q.jsx)(r.A, { spacing: 1, direction: 'row', flexWrap: 'wrap', children: o }),
          ],
        });
      }
      function Q() {
        var e, l, o, z, E, $;
        const { enqueueSnackbar: B } = (0, I.dh)(),
          G = (0, n.wA)(),
          U = (0, M.Mp)(),
          K = (0, p.rd)(),
          N = (0, _.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          V = (0, j.C)(),
          X = (0, b.Zp)(),
          [J, Q] = (0, i.useState)(''),
          [Y, ee] = (0, i.useState)(''),
          { loading: le, memberRoleList: oe } = (0, n.d4)((e) => ({
            loading: e.memberRole.loading,
            memberRoleList: e.memberRole.memberRoles,
          })),
          ne = (0, h.A)();
        console.log('memberRoleList >>', oe);
        const ie = 'member-role',
          te = sessionStorage.getItem(`rowsPerPage_${ie}`);
        (0, i.useEffect)(() => {
          sessionStorage.setItem('page-member-role', N.page + 1);
        }, [N.page]);
        const [se, re] = (0, i.useState)(),
          [ae, de] = (0, i.useState)({ from: '', to: '' }),
          [ce, ue] = (0, i.useState)('all'),
          [xe, he] = (0, i.useState)([]),
          ve = null === oe || void 0 === oe ? void 0 : oe.total,
          me = [
            { id: '', label: 'No.' },
            { id: 'title', label: 'Title' },
            { id: 'module', label: 'Modules' },
            { id: 'status', label: 'Status' },
            { id: 'action', label: 'Actions' },
          ];
        (0, i.useEffect)(() => {
          const e = {
            page: N.page + 1,
            sort: ce,
            date: ae,
            search: se || '',
            limit: te || N.rowsPerPage,
            dispatch: G,
          };
          G((0, D.wL)(e));
        }, [G, se, N.page, N.rowsPerPage, J.value, Y.value, ae, ce, te]),
          (0, i.useEffect)(() => {
            he(null === oe || void 0 === oe ? void 0 : oe.memberRoles);
          }, [oe]);
        const pe = [],
          ge =
            (null !== xe && void 0 !== xe && xe.length,
            !(null !== xe && void 0 !== xe && xe.length)),
          je = [
            {
              value: 'all',
              label: 'All',
              color: 'success',
              count:
                null === oe || void 0 === oe || null === (e = oe.counts) || void 0 === e
                  ? void 0
                  : e.allCount,
            },
            {
              value: 'active',
              label: 'Active',
              color: 'warning',
              count:
                null === oe || void 0 === oe || null === (l = oe.counts) || void 0 === l
                  ? void 0
                  : l.activeCount,
            },
            {
              value: 'inActive',
              label: 'Inactive',
              color: 'error',
              count:
                null === oe || void 0 === oe || null === (o = oe.counts) || void 0 === o
                  ? void 0
                  : o.inActiveCount,
            },
          ],
          Ae = (0, i.useCallback)(
            (e) => {
              const l = null === xe || void 0 === xe ? void 0 : xe.filter((l) => l.id !== e);
              B('Delete success!'),
                he(l),
                N.onUpdatePageDeleteRow(null === pe || void 0 === pe ? void 0 : pe.length);
            },
            [null === pe || void 0 === pe ? void 0 : pe.length, B, N, xe]
          ),
          be = (0, i.useCallback)(
            (e) => {
              K.push(g.f.dashboard.invoice.edit(e));
            },
            [K]
          ),
          we = (0, i.useCallback)(
            (e) => {
              K.push(g.f.dashboard.invoice.details(e));
            },
            [K]
          ),
          fe = (e) => {
            var l;
            X(
              null === g.f || void 0 === g.f || null === (l = g.f.dashboard) || void 0 === l
                ? void 0
                : l.memberRole_view(null === e || void 0 === e ? void 0 : e._id)
            );
          },
          Ce = (e) => {
            switch (e) {
              case 'Status':
              default:
                break;
              case 'Class':
                Q();
                break;
              case 'Lab Model':
                ee();
                break;
              case 'Search':
                re();
                break;
              case 'Reset':
                Q(), re();
            }
          },
          Se = (e, l) => {
            const o = { memberRoleId: e, dispatch: G, sort: ce };
            G((0, D.H3)(o));
          };
        return (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsx)(y.t, { title: 'Member Role' }),
            (0, q.jsxs)(c.A, {
              maxWidth: !U.themeStretch && 'xl',
              children: [
                (0, q.jsx)(T.A, {
                  heading: 'Member Role',
                  links: [{ name: 'Dashboard', href: g.f.dashboard.root }, { name: 'Member Role' }],
                  action: (0, q.jsx)(r.A, {
                    flexDirection: 'row',
                    spacing: 2,
                    children: (0, q.jsx)(w.A, {
                      href:
                        null === g.f ||
                        void 0 === g.f ||
                        null === (z = g.f.dashboard) ||
                        void 0 === z
                          ? void 0
                          : z.memberRole_create,
                      children: (0, q.jsx)(a.A, {
                        variant: 'contained',
                        startIcon: (0, q.jsx)(F.A, { icon: 'mingcute:add-line' }),
                        children: 'Member Role',
                      }),
                    }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, q.jsxs)(t.A, {
                  children: [
                    (0, q.jsxs)(r.A, {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      children: [
                        (0, q.jsx)(f.A, {
                          value: ce,
                          onChange: (e, l) => {
                            ue(l), N.setPage(0);
                          },
                          sx: {
                            pl: 2.5,
                            boxShadow: `inset 0 -2px 0 0 ${(0, v.X4)(ne.palette.grey[500], 0.08)}`,
                          },
                          children:
                            null === je || void 0 === je
                              ? void 0
                              : je.map((e) =>
                                  (0, q.jsx)(
                                    C.A,
                                    {
                                      value: e.value,
                                      label: e.label,
                                      iconPosition: 'end',
                                      icon: (0, q.jsx)(A.A, {
                                        variant:
                                          'all' === e.value || e.value === ce ? 'filled' : 'soft',
                                        color: e.color,
                                        children: e.count,
                                      }),
                                    },
                                    e.value
                                  )
                                ),
                        }),
                        (0, q.jsx)(O, {
                          onFilters: (e, l) => re(l),
                          setSelectedClass: Q,
                          isSearchAvailable: !0,
                          dateFilter: { state: ae, setState: de },
                          setSelectedLabModel: ee,
                          setPage: () => {
                            N.setPage(0);
                          },
                          setSort: ue,
                        }),
                      ],
                    }),
                    !(null !== N && void 0 !== N && N.dense) &&
                      ((null === J || void 0 === J ? void 0 : J.label) ||
                        se ||
                        (null === Y || void 0 === Y ? void 0 : Y.label)) &&
                      (0, q.jsx)(Z, {
                        filters: [{ title: 'Search', value: se }],
                        onFilters: Ce,
                        onResetFilters: Ce,
                        results: null === xe || void 0 === xe ? void 0 : xe.length,
                        sx: { p: 2.5, pt: 0 },
                      }),
                    (0, q.jsxs)(m.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: [
                        (0, q.jsx)(_.Uv, {
                          dense: N.dense,
                          numSelected:
                            null === (E = N.selected) || void 0 === E ? void 0 : E.length,
                          rowCount: null === xe || void 0 === xe ? void 0 : xe.length,
                          onSelectAllRows: (e) => {
                            N.onSelectAllRows(
                              e,
                              xe.map((e) => e.id)
                            );
                          },
                          action: (0, q.jsxs)(r.A, {
                            direction: 'row',
                            children: [
                              (0, q.jsx)(d.A, {
                                title: 'Sent',
                                children: (0, q.jsx)(x.A, {
                                  color: 'primary',
                                  children: (0, q.jsx)(F.A, { icon: 'iconamoon:send-fill' }),
                                }),
                              }),
                              (0, q.jsx)(d.A, {
                                title: 'Download',
                                children: (0, q.jsx)(x.A, {
                                  color: 'primary',
                                  children: (0, q.jsx)(F.A, { icon: 'eva:download-outline' }),
                                }),
                              }),
                              (0, q.jsx)(d.A, {
                                title: 'Print',
                                children: (0, q.jsx)(x.A, {
                                  color: 'primary',
                                  children: (0, q.jsx)(F.A, {
                                    icon: 'solar:printer-minimalistic-bold',
                                  }),
                                }),
                              }),
                              (0, q.jsx)(d.A, {
                                title: 'Delete',
                                children: (0, q.jsx)(x.A, {
                                  color: 'primary',
                                  onClick: V.onTrue,
                                  children: (0, q.jsx)(F.A, { icon: 'solar:trash-bin-trash-bold' }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, q.jsx)(W.A, {
                          children: (0, q.jsxs)(s.A, {
                            size: N.dense ? 'small' : 'medium',
                            sx: { minWidth: 800 },
                            children: [
                              (0, q.jsx)(_.er, {
                                order: N.order,
                                orderBy: N.orderBy,
                                headLabel: me,
                                rowCount: null === xe || void 0 === xe ? void 0 : xe.length,
                                numSelected:
                                  null === ($ = N.selected) || void 0 === $ ? void 0 : $.length,
                                onSort: N.onSort,
                              }),
                              le &&
                                (0, q.jsx)(u.A, {
                                  children: (0, q.jsx)(S.A, {
                                    children: (0, q.jsx)(R.A, {
                                      align: 'center',
                                      colSpan: 12,
                                      sx: { py: 3 },
                                      children: (0, q.jsx)(P.A, {
                                        sx: { textAlign: 'center' },
                                        children: (0, q.jsx)(k.A, { color: 'warning' }),
                                      }),
                                    }),
                                  }),
                                }),
                              (0, q.jsx)(u.A, {
                                children: (xe || []).map((e, l) => {
                                  var o;
                                  return (0, q.jsx)(
                                    H,
                                    {
                                      index: l,
                                      page: N.page + 1,
                                      rowsPerPage: te || N.rowsPerPage || 10,
                                      handleEditClick: fe,
                                      row: e,
                                      selected:
                                        null === N ||
                                        void 0 === N ||
                                        null === (o = N.selected) ||
                                        void 0 === o
                                          ? void 0
                                          : o.includes(e.id),
                                      onSelectRow: () => N.onSelectRow(e.id),
                                      onViewRow: () => we(e.id),
                                      onEditRow: () => be(e.id),
                                      onDeleteRow: () => Ae(e.id),
                                      loading: le,
                                      colSpan: null === me || void 0 === me ? void 0 : me.length,
                                      sort: ce,
                                      setSort: ue,
                                      onChangeStatus: Se,
                                    },
                                    e.id
                                  );
                                }),
                              }),
                              (0, q.jsx)(_.Sm, { notFound: ge }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, q.jsx)(_.We, {
                      count: ve || 0,
                      page: N.page,
                      rowsPerPage: N.rowsPerPage,
                      onPageChange: N.onChangePage,
                      onRowsPerPageChange: N.onChangeRowsPerPage,
                      dense: N.dense,
                      onChangeDense: N.onChangeDense,
                      identifier: ie,
                    }),
                  ],
                }),
              ],
            }),
            (0, q.jsx)(L.T, {
              open: V.value,
              onClose: V.onFalse,
              title: 'Delete',
              content: (0, q.jsxs)(q.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, q.jsxs)('strong', { children: [' ', N.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, q.jsx)(a.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  V.onFalse();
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
//# sourceMappingURL=8518.e6661d40.chunk.js.map
