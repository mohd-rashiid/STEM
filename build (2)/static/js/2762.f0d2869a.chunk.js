'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [2762],
  {
    896: (e, t, r) => {
      r.d(t, { A: () => h });
      var o = r(58168),
        s = r(98587),
        a = r(65043),
        n = (r(30805), r(58387)),
        i = r(98610),
        d = r(34535),
        l = r(98206),
        c = r(30279),
        p = r(8555),
        u = r(8309),
        m = r(54516),
        b = r(4162),
        A = r(114),
        f = r(70579);
      const x = [
          'children',
          'className',
          'defaultExpanded',
          'disabled',
          'disableGutters',
          'expanded',
          'onChange',
          'square',
          'slots',
          'slotProps',
          'TransitionComponent',
          'TransitionProps',
        ],
        g = (0, d.Ay)(p.A, {
          name: 'MuiAccordion',
          slot: 'Root',
          overridesResolver: (e, t) => {
            const { ownerState: r } = e;
            return [
              { [`& .${A.A.region}`]: t.region },
              t.root,
              !r.square && t.rounded,
              !r.disableGutters && t.gutters,
            ];
          },
        })(
          (e) => {
            let { theme: t } = e;
            const r = { duration: t.transitions.duration.shortest };
            return {
              position: 'relative',
              transition: t.transitions.create(['margin'], r),
              overflowAnchor: 'none',
              '&::before': {
                position: 'absolute',
                left: 0,
                top: -1,
                right: 0,
                height: 1,
                content: '""',
                opacity: 1,
                backgroundColor: (t.vars || t).palette.divider,
                transition: t.transitions.create(['opacity', 'background-color'], r),
              },
              '&:first-of-type': { '&::before': { display: 'none' } },
              [`&.${A.A.expanded}`]: {
                '&::before': { opacity: 0 },
                '&:first-of-type': { marginTop: 0 },
                '&:last-of-type': { marginBottom: 0 },
                '& + &': { '&::before': { display: 'none' } },
              },
              [`&.${A.A.disabled}`]: {
                backgroundColor: (t.vars || t).palette.action.disabledBackground,
              },
            };
          },
          (e) => {
            let { theme: t } = e;
            return {
              variants: [
                {
                  props: (e) => !e.square,
                  style: {
                    borderRadius: 0,
                    '&:first-of-type': {
                      borderTopLeftRadius: (t.vars || t).shape.borderRadius,
                      borderTopRightRadius: (t.vars || t).shape.borderRadius,
                    },
                    '&:last-of-type': {
                      borderBottomLeftRadius: (t.vars || t).shape.borderRadius,
                      borderBottomRightRadius: (t.vars || t).shape.borderRadius,
                      '@supports (-ms-ime-align: auto)': {
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                      },
                    },
                  },
                },
                {
                  props: (e) => !e.disableGutters,
                  style: { [`&.${A.A.expanded}`]: { margin: '16px 0' } },
                },
              ],
            };
          }
        ),
        h = a.forwardRef(function (e, t) {
          const r = (0, l.b)({ props: e, name: 'MuiAccordion' }),
            {
              children: d,
              className: p,
              defaultExpanded: h = !1,
              disabled: v = !1,
              disableGutters: y = !1,
              expanded: R,
              onChange: C,
              square: w = !1,
              slots: N = {},
              slotProps: k = {},
              TransitionComponent: G,
              TransitionProps: M,
            } = r,
            S = (0, s.A)(r, x),
            [$, T] = (0, m.A)({ controlled: R, default: h, name: 'Accordion', state: 'expanded' }),
            j = a.useCallback(
              (e) => {
                T(!$), C && C(e, !$);
              },
              [$, C, T]
            ),
            [q, ...I] = a.Children.toArray(d),
            P = a.useMemo(
              () => ({ expanded: $, disabled: v, disableGutters: y, toggle: j }),
              [$, v, y, j]
            ),
            V = (0, o.A)({}, r, { square: w, disabled: v, disableGutters: y, expanded: $ }),
            B = ((e) => {
              const { classes: t, square: r, expanded: o, disabled: s, disableGutters: a } = e,
                n = {
                  root: [
                    'root',
                    !r && 'rounded',
                    o && 'expanded',
                    s && 'disabled',
                    !a && 'gutters',
                  ],
                  region: ['region'],
                };
              return (0, i.A)(n, A.d, t);
            })(V),
            W = (0, o.A)({ transition: G }, N),
            D = (0, o.A)({ transition: M }, k),
            [E, L] = (0, b.A)('transition', {
              elementType: c.A,
              externalForwardedProps: { slots: W, slotProps: D },
              ownerState: V,
            });
          return (0, f.jsxs)(
            g,
            (0, o.A)({ className: (0, n.A)(B.root, p), ref: t, ownerState: V, square: w }, S, {
              children: [
                (0, f.jsx)(u.A.Provider, { value: P, children: q }),
                (0, f.jsx)(
                  E,
                  (0, o.A)({ in: $, timeout: 'auto' }, L, {
                    children: (0, f.jsx)('div', {
                      'aria-labelledby': q.props.id,
                      id: q.props['aria-controls'],
                      role: 'region',
                      className: B.region,
                      children: I,
                    }),
                  })
                ),
              ],
            })
          );
        });
    },
    8309: (e, t, r) => {
      r.d(t, { A: () => o });
      const o = r(65043).createContext({});
    },
    40710: (e, t, r) => {
      r.d(t, { A: () => f });
      var o = r(58168),
        s = r(98587),
        a = r(65043),
        n = r(58387),
        i = r(98610),
        d = r(34535),
        l = r(98206),
        c = r(92532),
        p = r(72372);
      function u(e) {
        return (0, p.Ay)('MuiAccordionDetails', e);
      }
      (0, c.A)('MuiAccordionDetails', ['root']);
      var m = r(70579);
      const b = ['className'],
        A = (0, d.Ay)('div', {
          name: 'MuiAccordionDetails',
          slot: 'Root',
          overridesResolver: (e, t) => t.root,
        })((e) => {
          let { theme: t } = e;
          return { padding: t.spacing(1, 2, 2) };
        }),
        f = a.forwardRef(function (e, t) {
          const r = (0, l.b)({ props: e, name: 'MuiAccordionDetails' }),
            { className: a } = r,
            d = (0, s.A)(r, b),
            c = r,
            p = ((e) => {
              const { classes: t } = e;
              return (0, i.A)({ root: ['root'] }, u, t);
            })(c);
          return (0, m.jsx)(
            A,
            (0, o.A)({ className: (0, n.A)(p.root, a), ref: t, ownerState: c }, d)
          );
        });
    },
    69570: (e, t, r) => {
      r.d(t, { A: () => g });
      var o = r(58168),
        s = r(98587),
        a = r(65043),
        n = r(58387),
        i = r(98610),
        d = r(34535),
        l = r(98206),
        c = r(72949),
        p = r(8309),
        u = r(64e3),
        m = r(70579);
      const b = ['children', 'className', 'expandIcon', 'focusVisibleClassName', 'onClick'],
        A = (0, d.Ay)(c.A, {
          name: 'MuiAccordionSummary',
          slot: 'Root',
          overridesResolver: (e, t) => t.root,
        })((e) => {
          let { theme: t } = e;
          const r = { duration: t.transitions.duration.shortest };
          return {
            display: 'flex',
            minHeight: 48,
            padding: t.spacing(0, 2),
            transition: t.transitions.create(['min-height', 'background-color'], r),
            [`&.${u.A.focusVisible}`]: { backgroundColor: (t.vars || t).palette.action.focus },
            [`&.${u.A.disabled}`]: { opacity: (t.vars || t).palette.action.disabledOpacity },
            [`&:hover:not(.${u.A.disabled})`]: { cursor: 'pointer' },
            variants: [
              {
                props: (e) => !e.disableGutters,
                style: { [`&.${u.A.expanded}`]: { minHeight: 64 } },
              },
            ],
          };
        }),
        f = (0, d.Ay)('div', {
          name: 'MuiAccordionSummary',
          slot: 'Content',
          overridesResolver: (e, t) => t.content,
        })((e) => {
          let { theme: t } = e;
          return {
            display: 'flex',
            flexGrow: 1,
            margin: '12px 0',
            variants: [
              {
                props: (e) => !e.disableGutters,
                style: {
                  transition: t.transitions.create(['margin'], {
                    duration: t.transitions.duration.shortest,
                  }),
                  [`&.${u.A.expanded}`]: { margin: '20px 0' },
                },
              },
            ],
          };
        }),
        x = (0, d.Ay)('div', {
          name: 'MuiAccordionSummary',
          slot: 'ExpandIconWrapper',
          overridesResolver: (e, t) => t.expandIconWrapper,
        })((e) => {
          let { theme: t } = e;
          return {
            display: 'flex',
            color: (t.vars || t).palette.action.active,
            transform: 'rotate(0deg)',
            transition: t.transitions.create('transform', {
              duration: t.transitions.duration.shortest,
            }),
            [`&.${u.A.expanded}`]: { transform: 'rotate(180deg)' },
          };
        }),
        g = a.forwardRef(function (e, t) {
          const r = (0, l.b)({ props: e, name: 'MuiAccordionSummary' }),
            { children: d, className: c, expandIcon: g, focusVisibleClassName: h, onClick: v } = r,
            y = (0, s.A)(r, b),
            { disabled: R = !1, disableGutters: C, expanded: w, toggle: N } = a.useContext(p.A),
            k = (0, o.A)({}, r, { expanded: w, disabled: R, disableGutters: C }),
            G = ((e) => {
              const { classes: t, expanded: r, disabled: o, disableGutters: s } = e,
                a = {
                  root: ['root', r && 'expanded', o && 'disabled', !s && 'gutters'],
                  focusVisible: ['focusVisible'],
                  content: ['content', r && 'expanded', !s && 'contentGutters'],
                  expandIconWrapper: ['expandIconWrapper', r && 'expanded'],
                };
              return (0, i.A)(a, u.T, t);
            })(k);
          return (0, m.jsxs)(
            A,
            (0, o.A)(
              {
                focusRipple: !1,
                disableRipple: !0,
                disabled: R,
                component: 'div',
                'aria-expanded': w,
                className: (0, n.A)(G.root, c),
                focusVisibleClassName: (0, n.A)(G.focusVisible, h),
                onClick: (e) => {
                  N && N(e), v && v(e);
                },
                ref: t,
                ownerState: k,
              },
              y,
              {
                children: [
                  (0, m.jsx)(f, { className: G.content, ownerState: k, children: d }),
                  g &&
                    (0, m.jsx)(x, { className: G.expandIconWrapper, ownerState: k, children: g }),
                ],
              }
            )
          );
        });
    },
  },
]);
//# sourceMappingURL=2762.f0d2869a.chunk.js.map
