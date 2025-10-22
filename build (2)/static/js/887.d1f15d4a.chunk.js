'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [887],
  {
    52768: (e, i, t) => {
      t.r(i), t.d(i, { default: () => ee });
      var l = t(65043),
        o = t(73216),
        n = t(79456),
        d = t(19252),
        r = t(67132),
        a = t(13909),
        s = t(33893),
        u = t(88700),
        c = t(92382),
        v = t(80229),
        m = (t(4430), t(69078), t(34535)),
        p = t(74600),
        h = t(96446),
        f = t(36591),
        x = t(94496),
        g = t(49633),
        y = t(80899),
        _ = t(46987),
        b = t(57353),
        j = t.n(b),
        A = t(24858),
        S = t(18403),
        w = t(14990),
        C = t(98083),
        P = t(38246),
        k = t(68903),
        E = t(45376),
        I = t(67784),
        O = t(55),
        q = t(28853),
        R = t(90679),
        F = t(77105),
        D = t(92364),
        L = t(26240),
        N = t(30344),
        W = t(83462),
        T = t(4219),
        H = t(35316),
        B = t(29347),
        z = t(70579);
      const Y = '/assets/otherproduct/modalimage.png';
      function K(e) {
        let { open: i, setOpen: t } = e;
        const o = (0, L.A)(),
          n = (0, r.rd)(),
          d = (0, N.A)(o.breakpoints.down('md')),
          [a, s] = (0, l.useState)(5);
        return (
          (0, l.useEffect)(() => {
            if (a > 0) {
              const e = setInterval(() => {
                s((e) => e - 1);
              }, 1e3);
              return () => clearInterval(e);
            }
            return n.push('/home');
          }, [a, n]),
          (0, z.jsx)('div', {
            children: (0, z.jsxs)(W.A, {
              fullScreen: d,
              open: i,
              'aria-labelledby': 'responsive-dialog-title',
              PaperProps: {
                sx: {
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  minHeight: '40vh',
                  maxWidth: '700px',
                  width: '100%',
                  padding: '20px',
                },
              },
              children: [
                (0, z.jsx)(T.A, {
                  id: 'responsive-dialog-title',
                  sx: { textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold' },
                  children: 'You\u2019ve successfully registered. Thank you!',
                }),
                (0, z.jsxs)(H.A, {
                  sx: {
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '100%',
                    padding: '0 20px',
                  },
                  children: [
                    (0, z.jsx)(f.A, {
                      component: 'img',
                      src: Y,
                      alt: 'modal image',
                      style: {
                        width: '50vw',
                        maxWidth: '140px',
                        height: 'auto',
                        marginBottom: '20px',
                      },
                    }),
                    (0, z.jsx)(x.A, {
                      variant: 'caption',
                      color: 'text.disabled',
                      fontSize: 15,
                      children: `You will be redirected to Home page in ${a} sec`,
                    }),
                  ],
                }),
                (0, z.jsx)(B.A, {
                  sx: {
                    display: 'flex',
                    justifyContent: 'center',
                    width: '100%',
                    paddingBottom: '20px',
                  },
                  children: (0, z.jsx)(g.A, {
                    onClick: () => {
                      t(!1), null === n || void 0 === n || n.push('/home');
                    },
                    variant: 'contained',
                    fullWidth: !0,
                    sx: {
                      backgroundColor: '#F49935',
                      color: '#fff',
                      maxWidth: '500px',
                      margin: '0 20px',
                      padding: '10px',
                      '&:hover': { backgroundColor: '#E64A19' },
                    },
                    children: 'Go back to home',
                  }),
                }),
              ],
            }),
          })
        );
      }
      function M(e) {
        let { formFields: i, offerAmount: t, productId: o, isPaymentRequired: d, refId: r } = e;
        const a = j()(),
          [s, c] = (0, l.useState)(!1),
          [v, m] = (0, l.useState)(''),
          [f, g] = (0, l.useState)(null),
          [b, L] = (0, l.useState)(null),
          [N, W] = (0, l.useState)(''),
          [T, H] = (0, l.useState)(''),
          [B, Y] = (0, l.useState)(''),
          { enqueueSnackbar: M } = (0, _.dh)(),
          [U, G] = (0, l.useState)(!1),
          [$, V] = (0, l.useState)(!1),
          [X, J] = (0, l.useState)(!1),
          [Q, Z] = (0, l.useState)('91'),
          ee = (0, n.wA)(),
          {
            countryList: ie,
            districtList: te,
            stateList: le,
            otherProductRegister: oe,
            otherProductPaymentInfo: ne,
            paymentKey: de,
          } = (0, n.d4)((e) => ({
            loadingCountry: e.partner.loading,
            loadingState: e.address.loading,
            countryList: e.country.country,
            stateList: e.address.state,
            districtList: e.address.district,
            otherProductRegister: e.otherProducts.otherProductRegister,
            otherProductPaymentInfo: e.otherProducts.otherProductPaymentInfo,
            paymentKey: e.otherProducts.paymentKey,
          })),
          [re, ae] = (0, l.useState)([]);
        (0, l.useEffect)(() => {
          ae(i);
        }, [i]),
          (0, l.useEffect)(() => {
            'Other' === (null === f || void 0 === f ? void 0 : f.label) ? G(!0) : G(!1);
          }, [f]),
          (0, l.useEffect)(() => {
            'Other' === (null === b || void 0 === b ? void 0 : b.label) ? V(!0) : V(!1);
          }, [b]),
          (0, l.useEffect)(() => {
            'Other' === (null === T || void 0 === T ? void 0 : T.label) ? J(!0) : J(!1);
          }, [T]),
          (0, l.useEffect)(() => {
            const e = { dispatch: ee, page: 1, search: v };
            ee((0, O.Up)(e));
          }, [ee, v]),
          (0, l.useEffect)(() => {
            null !== f &&
              void 0 !== f &&
              f.value &&
              ee(
                (0, q.J)({
                  countryId: null === f || void 0 === f ? void 0 : f.value,
                  page: '',
                  search: N,
                  limit: '',
                })
              );
          }, [ee, f, N]),
          (0, l.useEffect)(() => {
            const e = {
              page: 1,
              search: B,
              limit: '',
              dispatch: ee,
              stateId: null === b || void 0 === b ? void 0 : b.value,
            };
            ee((0, q.I)(e));
          }, [ee, B, b]);
        const se = i.reduce(
            (e, i) => (
              (e[i.name] =
                null !== i && void 0 !== i && i.required
                  ? y.Yj().required(`${i.label} is required`)
                  : y.Yj()),
              e
            ),
            {}
          ),
          ue = y.Ik().shape(se),
          ce = (0, A.mN)({ resolver: (0, S.t)(ue) }),
          {
            handleSubmit: ve,
            formState: { isSubmitting: me },
            reset: pe,
          } = ce,
          he = () => {
            c(!d);
          };
        console.log('title =>'), console.log('data :', oe);
        const [fe, xe] = (0, l.useState)(!1);
        (0, l.useEffect)(() => {
          const e = { dispatch: ee };
          ee((0, u.C7)(e));
        }, [ee]);
        const ge = (0, l.useCallback)(async () => {
          xe(!0);
          try {
            const e = { registration: null === oe || void 0 === oe ? void 0 : oe._id };
            ee((0, u.Q2)(e));
          } catch (e) {
            M({ message: 'payment verification failed, try again', variant: 'error' });
          }
        }, [ee, null === oe || void 0 === oe ? void 0 : oe._id, M]);
        (0, l.useEffect)(() => {
          !d ||
            null === oe ||
            void 0 === oe ||
            !oe._id ||
            (null !== oe && void 0 !== oe && oe.is_paid) ||
            ge();
        }, [
          ge,
          d,
          null === oe || void 0 === oe ? void 0 : oe._id,
          null === oe || void 0 === oe ? void 0 : oe.is_paid,
        ]);
        const ye = null === ne || void 0 === ne ? void 0 : ne.razorPayOrder,
          _e = (0, l.useCallback)(() => {
            if (
              null === de ||
              void 0 === de ||
              !de.keyId ||
              null === ye ||
              void 0 === ye ||
              !ye.amount ||
              null === ye ||
              void 0 === ye ||
              !ye.id
            )
              return void ee(
                M({
                  message: 'Payment information is missing, please try again',
                  variant: 'warning',
                })
              );
            const e = {
                key: null === de || void 0 === de ? void 0 : de.keyId,
                amount: null === ye || void 0 === ye ? void 0 : ye.amount,
                currency: 'INR',
                order_id: null === ye || void 0 === ye ? void 0 : ye.id,
                prefill: {
                  name: (null === oe || void 0 === oe ? void 0 : oe.name) || 'Stem-Xpert',
                  email:
                    (null === oe || void 0 === oe ? void 0 : oe.email) || 'contact@stem-xpert.com',
                  contact: (null === oe || void 0 === oe ? void 0 : oe.phone) || '+919400451133',
                },
                readonly: { email: !0, contact: !0 },
                handler: async (e) => {
                  console.log(e);
                  try {
                    c(!0), xe(!1), ee((0, R.WV)());
                  } catch (i) {
                    console.error('Payment verification failed:', i),
                      ee(
                        M({
                          message: 'Payment verification failed, please try again.',
                          variant: 'error',
                        })
                      );
                  }
                },
                notes: { address: 'Razorpay Corporate Office' },
                theme: { color: '#3399cc' },
              },
              i = new a(e);
            i.open(),
              xe(!1),
              i.on('payment.failed', (e) => {
                xe(!1),
                  console.log('Payment failed:', e),
                  ee(M({ message: 'Payment failed, please try again.', variant: 'error' }));
              });
          }, [
            null === de || void 0 === de ? void 0 : de.keyId,
            null === ye || void 0 === ye ? void 0 : ye.amount,
            null === ye || void 0 === ye ? void 0 : ye.id,
            null === oe || void 0 === oe ? void 0 : oe.name,
            null === oe || void 0 === oe ? void 0 : oe.email,
            null === oe || void 0 === oe ? void 0 : oe.phone,
            a,
            ee,
            M,
          ]);
        function be(e) {
          if (!e) return '';
          return e
            .replace(/[_-]/g, ' ')
            .trim()
            .split(' ')
            .map((e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase())
            .join(' ');
        }
        (0, l.useEffect)(() => {
          null !== ye && void 0 !== ye && ye.id && null !== de && void 0 !== de && de.keyId && _e();
        }, [
          _e,
          null === ye || void 0 === ye ? void 0 : ye.id,
          null === de || void 0 === de ? void 0 : de.keyId,
        ]);
        const je = [
            { label: 'Other', value: '' },
            ...((null === ie || void 0 === ie ? void 0 : ie.countries) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          Ae = (e) => {
            m(e.target.value);
          },
          Se = [
            { label: 'Other', value: '' },
            ...((null === le || void 0 === le ? void 0 : le.states) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          we = (e) => {
            W(e.target.value);
          },
          Ce = [
            { label: 'Other', value: '' },
            ...((null === te || void 0 === te ? void 0 : te.districts) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          Pe = (e) => {
            Y(e.target.value);
          },
          ke = (e) => {
            var i, t, l, o;
            switch (null === e || void 0 === e ? void 0 : e.default_field) {
              case 'NAME':
              case 'EMAIL':
              case 'GRADE':
                return (0, z.jsx)(F.o3, {
                  name:
                    (e.is_default_field
                      ? e.default_field
                      : null === (i = e.custom_field) || void 0 === i
                        ? void 0
                        : i.title) || '',
                  label: e.is_default_field
                    ? be(e.default_field)
                    : be(null === (t = e.custom_field) || void 0 === t ? void 0 : t.title),
                  type:
                    'EMAIL' === (null === e || void 0 === e ? void 0 : e.default_field)
                      ? 'email'
                      : e.is_default_field
                        ? e.field_type
                        : null === (l = e.custom_field) || void 0 === l
                          ? void 0
                          : l.type,
                  required:
                    null !== e && void 0 !== e && e.is_default_field
                      ? null === e || void 0 === e
                        ? void 0
                        : e.is_required
                      : null === e || void 0 === e || null === (o = e.custom_field) || void 0 === o
                        ? void 0
                        : o.required,
                  fullWidth: !0,
                });
              case 'PHONE':
                return (0, z.jsx)(p.A, {
                  position: 'relative',
                  children: (0, z.jsx)(D.p, {
                    name: 'phone',
                    label: 'Phone Number',
                    placeholder: 'Enter Phone Number',
                    required: null === e || void 0 === e ? void 0 : e.is_required,
                    setSelectedCode: (e) =>
                      ((e) => {
                        const i = (0, C.K)(e);
                        Z(i);
                      })(e),
                  }),
                });
              default:
                return '';
            }
          },
          Ee =
            null === re || void 0 === re
              ? void 0
              : re.find(
                  (e) =>
                    'ADDRESS_FIELDS' === (null === e || void 0 === e ? void 0 : e.default_field)
                ),
          Ie = (0, z.jsxs)(z.Fragment, {
            children: [
              (0, z.jsx)(k.Ay, {
                item: !0,
                xs: 12,
                sm: 6,
                md: 6,
                children: (0, z.jsx)(E.A, {
                  id: 'country-select-demo',
                  options: je,
                  autoHighlight: !0,
                  size: 'medium',
                  getOptionLabel: (e) => e.label,
                  onChange: (e, i) => {
                    g(i || '');
                  },
                  renderOption: (e, i) =>
                    (0, z.jsx)(h.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: i.label,
                    }),
                  renderInput: (e) =>
                    (0, z.jsx)(I.A, {
                      ...e,
                      label: 'Country',
                      name: 'country',
                      required: null === Ee || void 0 === Ee ? void 0 : Ee.is_required,
                      onChange: Ae,
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
              }),
              (null === f || void 0 === f ? void 0 : f.value) &&
                (0, z.jsx)(k.Ay, {
                  item: !0,
                  xs: 12,
                  sm: 6,
                  md: 6,
                  children: (0, z.jsx)(E.A, {
                    id: 'state-select-demo',
                    options: Se,
                    autoHighlight: !0,
                    getOptionLabel: (e) => e.label,
                    onChange: (e, i) => {
                      L({
                        value: (null === i || void 0 === i ? void 0 : i.value) || '',
                        label: (null === i || void 0 === i ? void 0 : i.label) || '',
                      });
                    },
                    renderOption: (e, i) =>
                      (0, z.jsx)(h.A, {
                        component: 'li',
                        sx: { '& > img': { mr: 2, flexShrink: 0 } },
                        ...e,
                        children: i.label,
                      }),
                    renderInput: (e) =>
                      (0, z.jsx)(I.A, {
                        ...e,
                        label: 'State/Emirates/Province',
                        name: 'address.state',
                        required: null === Ee || void 0 === Ee ? void 0 : Ee.is_required,
                        onChange: we,
                        inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                      }),
                  }),
                }),
              (null === b || void 0 === b ? void 0 : b.value) &&
                (0, z.jsx)(k.Ay, {
                  item: !0,
                  xs: 12,
                  sm: 6,
                  md: 6,
                  children: (0, z.jsx)(E.A, {
                    id: 'country-select-demo',
                    sx: { width: '100%' },
                    options: Ce,
                    autoHighlight: !0,
                    getOptionLabel: (e) => e.label,
                    onChange: (e, i) => {
                      H(i);
                    },
                    renderOption: (e, i) =>
                      (0, z.jsx)(h.A, { component: 'li', ...e, children: i.label }),
                    renderInput: (e) =>
                      (0, z.jsx)(I.A, {
                        ...e,
                        label: 'District',
                        required: null === Ee || void 0 === Ee ? void 0 : Ee.is_required,
                        name: 'district',
                        onChange: Pe,
                        inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                      }),
                  }),
                }),
              U &&
                (0, z.jsx)(k.Ay, {
                  item: !0,
                  xs: 12,
                  sm: 6,
                  md: 6,
                  children: (0, z.jsx)(F.o3, {
                    name: 'OTHER_COUNTRY',
                    label: 'Other Country',
                    type: 'text',
                    required: null === Ee || void 0 === Ee ? void 0 : Ee.is_required,
                    fullWidth: !0,
                  }),
                }),
              (U || $) &&
                (0, z.jsx)(k.Ay, {
                  item: !0,
                  xs: 12,
                  sm: 6,
                  md: 6,
                  children: (0, z.jsx)(F.o3, {
                    name: 'OTHER_STATE',
                    label: 'Other State',
                    type: 'text',
                    required: null === Ee || void 0 === Ee ? void 0 : Ee.is_required,
                    fullWidth: !0,
                  }),
                }),
              (U || $ || X) &&
                (0, z.jsx)(k.Ay, {
                  item: !0,
                  xs: 12,
                  sm: 6,
                  md: 6,
                  children: (0, z.jsx)(F.o3, {
                    name: 'OTHER_DISTRICT',
                    label: 'Other District',
                    type: 'text',
                    required: null === Ee || void 0 === Ee ? void 0 : Ee.is_required,
                    fullWidth: !0,
                  }),
                }),
            ],
          });
        return (0, z.jsxs)(z.Fragment, {
          children: [
            (0, z.jsxs)(p.A, {
              spacing: 3,
              sx: {
                maxWidth: 600,
                margin: 'auto',
                marginTop: '20px',
                marginBottom: '20px',
                padding: 3,
                backgroundColor: 'white',
                borderRadius: 2,
                boxShadow: 3,
                marginLeft: { xs: 2, sm: 'auto' },
                marginRight: { xs: 2, sm: 'auto' },
              },
              children: [
                (0, z.jsx)(x.A, {
                  variant: 'subtitle1',
                  fontSize: 18,
                  gutterBottom: !0,
                  children: 'Enter your Details to Register',
                }),
                (0, z.jsxs)(F.Ay, {
                  methods: ce,
                  onSubmit: ve(async (e) => {
                    var t;
                    e.PHONE && (e.PHONE = e.PHONE.toString());
                    const l = [],
                      n = Object.keys(e).reduce((t, o) => {
                        const n = i.find((e) => {
                          var i;
                          return e.is_default_field
                            ? e.default_field === o
                            : (null === (i = e.custom_field) || void 0 === i ? void 0 : i.title) ===
                                o;
                        });
                        return (
                          n && !n.is_default_field
                            ? l.push({ custom_field: n.custom_field._id, value: e[o] })
                            : (t[o.toLowerCase()] = e[o]),
                          t
                        );
                      }, {}),
                      d = {
                        dispatch: ee,
                        reset: pe,
                        state: {
                          ...n,
                          phone:
                            null !== e && void 0 !== e && e.phone
                              ? null ===
                                  (t = (0, w.l)(null === e || void 0 === e ? void 0 : e.phone)) ||
                                void 0 === t
                                ? void 0
                                : t.nationalNumber
                              : '',
                          country_code: null !== e && void 0 !== e && e.phone ? Q : '',
                          other_product: o,
                          custom_field_data: l,
                          country: (null === f || void 0 === f ? void 0 : f.value) || null,
                          state: (null === b || void 0 === b ? void 0 : b.value) || null,
                          district: (null === T || void 0 === T ? void 0 : T.value) || null,
                          referral_id: r || null,
                        },
                        handlemModal: he,
                      };
                    ee((0, u.Lf)(d));
                  }),
                  children: [
                    (0, z.jsxs)(k.Ay, {
                      container: !0,
                      spacing: 2.5,
                      children: [
                        null === re || void 0 === re
                          ? void 0
                          : re.map((e) => {
                              var i, t, l;
                              return (0, z.jsx)(z.Fragment, {
                                children:
                                  'ADDRESS_FIELDS' !==
                                    (null === e || void 0 === e ? void 0 : e.default_field) &&
                                  (0, z.jsx)(
                                    k.Ay,
                                    {
                                      item: !0,
                                      xs: 12,
                                      sm: 6,
                                      children:
                                        null !== e && void 0 !== e && e.is_default_field
                                          ? ke(e)
                                          : (0, z.jsx)(F.o3, {
                                              name:
                                                (null === (i = e.custom_field) || void 0 === i
                                                  ? void 0
                                                  : i.title) || '',
                                              label: be(
                                                null === (t = e.custom_field) || void 0 === t
                                                  ? void 0
                                                  : t.title
                                              ),
                                              type:
                                                null === (l = e.custom_field) || void 0 === l
                                                  ? void 0
                                                  : l.custom_field_type,
                                              required:
                                                null === e || void 0 === e ? void 0 : e.is_required,
                                              fullWidth: !0,
                                            }),
                                    },
                                    e.name
                                  ),
                              });
                            }),
                        null === re || void 0 === re
                          ? void 0
                          : re.map((e) =>
                              (0, z.jsx)(z.Fragment, {
                                children:
                                  'ADDRESS_FIELDS' ===
                                    (null === e || void 0 === e ? void 0 : e.default_field) && Ie,
                              })
                            ),
                      ],
                    }),
                    (0, z.jsx)(p.A, {
                      direction: 'row',
                      justifyContent: 'space-between',
                      spacing: 2,
                      sx: { marginTop: 2 },
                      children: (0, z.jsx)(P.A, {
                        type: 'submit',
                        variant: 'contained',
                        size: 'large',
                        loading: fe || me,
                        sx: {
                          backgroundColor: '#F49935',
                          '&:hover': { backgroundColor: 'darkorange' },
                        },
                        fullWidth: !0,
                        children: t ? ` Pay \u20b9${t} & Register ` : 'Register',
                      }),
                    }),
                  ],
                }),
              ],
            }),
            s && (0, z.jsx)(K, { open: s, setOpen: c }),
          ],
        });
      }
      M.defaultProps = { formFields: [] };
      var U = t(55900);
      const G = (0, m.Ay)('ul')((e) => {
          let { theme: i } = e;
          return {
            position: 'absolute',
            bottom: '25px',
            left: '53%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '1px',
            listStyle: 'none',
            padding: 0,
            margin: 0,
            zIndex: 1,
          };
        }),
        $ = (0, m.Ay)('li')((e) => {
          let { active: i } = e;
          return {
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: i ? '#FFA500' : 'rgba(128, 128, 128, 0.3)',
            cursor: 'pointer',
            '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
          };
        });
      function V() {
        var e, i, t, r, a;
        const s = (0, l.useRef)(null),
          u =
            null === (e = (0, o.zy)().search.split('?ref_id=')[1]) || void 0 === e
              ? void 0
              : e.split('&')[0],
          { alldatas: m } = (0, n.d4)((e) => ({ alldatas: e.otherProducts.alldatas })),
          { isMobile: y } = (0, U.Y0)(),
          _ = {
            dots: !0,
            dotsClass: 'slick-dots custom-dots',
            infinite: !0,
            autoplay: !0,
            autoplaySpeed: 3e3,
            speed: 500,
            slidesToShow: 1,
            slidesToScroll: 1,
            appendDots: (e) =>
              (0, z.jsx)(G, {
                children: e.map((e, i) =>
                  (0, z.jsx)(
                    $,
                    { active: e.props.className.includes('slick-active'), children: e },
                    i
                  )
                ),
              }),
            customPaging: () => (0, z.jsx)('div', {}),
            arrows: !1,
          },
          b = m,
          j = null === b || void 0 === b ? void 0 : b.description,
          A = () =>
            y
              ? null === b || void 0 === b
                ? void 0
                : b.app_banner_images
              : null === b || void 0 === b
                ? void 0
                : b.web_banner_images,
          S = () => {
            s.current && s.current.scrollIntoView({ behavior: 'smooth' });
          };
        return (0, z.jsxs)(z.Fragment, {
          children: [
            (null === (i = A()) || void 0 === i ? void 0 : i.length) > 0 &&
              (0, z.jsx)(p.A, {
                sx: { overflow: 'hidden' },
                children: (0, z.jsx)(c.A, {
                  ..._,
                  children:
                    null === (t = A()) || void 0 === t
                      ? void 0
                      : t.map((e, i) =>
                          (0, z.jsx)(
                            h.A,
                            {
                              className: 'image-mini-carousal',
                              sx: { width: '100%', cursor: 'pointer' },
                              onClick: S,
                              children: (0, z.jsx)(f.A, {
                                component: 'img',
                                src: null === e || void 0 === e ? void 0 : e.url,
                                alt: '',
                                sx: { objectFit: 'cover', aspectRatio: y ? 1 : 3.2 },
                              }),
                            },
                            i
                          )
                        ),
                }),
              }),
            (0, z.jsxs)(d.A, {
              maxWidth: 'xl',
              sx: { my: 0, px: '0px !important' },
              children: [
                (0, z.jsxs)(p.A, {
                  my: 4,
                  px: 0,
                  children: [
                    (null === b || void 0 === b ? void 0 : b.is_show_title) &&
                      (0, z.jsx)(x.A, {
                        textAlign: 'center',
                        variant: 'h3',
                        color: 'white',
                        children: null === b || void 0 === b ? void 0 : b.title,
                      }),
                    (0, z.jsx)(h.A, {
                      color: 'white',
                      width: '100%',
                      children: j ? (0, v.Ay)(String(j)) : '',
                    }),
                  ],
                }),
                (0, z.jsx)(p.A, {
                  mb: 6,
                  children:
                    null ===
                      (r = y
                        ? null === b || void 0 === b
                          ? void 0
                          : b.app_section_images
                        : null === b || void 0 === b
                          ? void 0
                          : b.web_section_images) || void 0 === r
                      ? void 0
                      : r.map((e, i) => {
                          const t = Boolean(null === e || void 0 === e ? void 0 : e.link);
                          return (0, z.jsx)(
                            g.A,
                            {
                              sx: { cursor: t ? 'pointer' : 'default', p: '0px !important' },
                              onClick: () => {
                                t && window.open(e.link, '_blank');
                              },
                              children: (0, z.jsx)(f.A, {
                                component: 'img',
                                src: null === e || void 0 === e ? void 0 : e.url,
                                alt: '',
                                sx: {
                                  objectFit: 'contain',
                                  width: '100%',
                                  transition: 'transform 0.3s ease',
                                },
                              }),
                            },
                            i
                          );
                        }),
                }),
                (null === b || void 0 === b || null === (a = b.form_data_fields) || void 0 === a
                  ? void 0
                  : a.length) > 0 &&
                  (0, z.jsx)(h.A, {
                    ref: s,
                    children: (0, z.jsx)(M, {
                      formFields: b.form_data_fields,
                      offerAmount: b.is_payment_required ? b.offer_price : void 0,
                      productId: b._id,
                      isPaymentRequired: b.is_payment_required,
                      refId: u,
                    }),
                  }),
              ],
            }),
          ],
        });
      }
      var X = t(35475),
        J = t(22590);
      const Q = t.p + 'static/media/draft.97e37443808838e73994.png';
      function Z() {
        return (0, z.jsxs)(p.A, {
          height: '58vh',
          direction: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          children: [
            (0, z.jsx)(f.A, { component: 'img', src: Q, alt: '', sx: { width: 500 } }),
            (0, z.jsx)(h.A, {
              sx: { backgroundColor: '#FF8148', height: 6, width: 40, borderRadius: '50px' },
              my: 5,
            }),
            (0, z.jsx)(X.N_, {
              to: J.f.public.home,
              children: (0, z.jsx)(g.A, {
                size: 'small',
                sx: {
                  mb: 5,
                  px: 2,
                  py: 2.3,
                  backgroundColor: '#FF5630',
                  color: 'white',
                  ':hover': { backgroundColor: '#FF5630', color: 'white' },
                },
                children: 'Take me home',
              }),
            }),
            (0, z.jsx)(X.N_, {
              to: '/contactUs',
              children: (0, z.jsx)(x.A, {
                variant: 'body2',
                color: '#BBBBBB',
                sx: { textDecoration: 'underline', cursor: 'pointer' },
                children: 'Contact us',
              }),
            }),
          ],
        });
      }
      function ee() {
        const e = (0, n.wA)(),
          i = (0, o.g)(),
          t = (0, r.a8)(),
          c = a.y3 + t,
          { otherProductData: v } = (0, n.d4)((e) => ({
            otherProductData: e.otherProducts.alldatas,
          })),
          m = null === i || void 0 === i ? void 0 : i.title.replaceAll('-', ' ');
        return (
          (0, l.useEffect)(() => {
            if (m) {
              const i = { title: m, dispatch: e };
              e((0, u.KN)(i));
            }
          }, [e, m]),
          (0, z.jsxs)(d.A, {
            maxWidth: 'xl',
            sx: { px: '0px !important' },
            children: [
              (0, z.jsx)(s.A, {
                title: m,
                description: '',
                keywords: ' ',
                openGraph: { title: '', description: '' },
                twitter: { title: '', description: '' },
                canonical: c,
              }),
              ' ',
              null === v || void 0 === v || !v._id || (null !== v && void 0 !== v && v.is_active)
                ? (0, z.jsx)(V, {})
                : (0, z.jsx)(Z, {}),
            ],
          })
        );
      }
    },
  },
]);
//# sourceMappingURL=887.d1f15d4a.chunk.js.map
