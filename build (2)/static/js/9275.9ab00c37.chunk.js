'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [9275],
  {
    95073: (e, l, i) => {
      i.d(l, { A: () => W });
      var o = i(24858),
        n = i(65043),
        r = i(79456),
        t = i(38246),
        s = i(49633),
        d = i(26240),
        a = i(30344),
        c = i(74600),
        u = i(71861),
        v = i(94496),
        x = i(19042),
        h = i(83462),
        p = i(4219),
        m = i(35316),
        g = i(29347),
        b = i(73329),
        j = i(1427),
        A = i(76517),
        f = i(87410),
        _ = i(86213),
        y = i(33155),
        w = i(67537),
        C = i(21305),
        k = i(42734),
        S = i(35964),
        F = i(63471),
        z = i(97334),
        I = i(26487),
        D = i(96446),
        E = i(71716),
        M = i(68903),
        R = i(13877),
        L = i(94289),
        P = i(75869),
        T = i(77804),
        U = i(77105),
        B = i(3726),
        N = i(69039),
        V = i(13909),
        $ = i(70579);
      const H = (e) => {
        var l, i;
        let {
          title: o,
          uploadUrl: t,
          deleteUrl: d,
          setImagesPreview: a,
          imagesPreview: u,
          isMultiple: x,
          theme: h,
          onChangeUpdate: p,
          isUpdate: m,
          isNoPreview: g,
          type: b,
          bannerTab: j,
          isSection: A,
          isResource: f,
        } = e;
        const k = (0, r.wA)(),
          S = `${V.ts}resources/v2/admin/upload`,
          H = d || '/file/admin/delete',
          W = f ? 500 : 2,
          { token: G } = (0, R.Nm)(V.xV),
          [K, Y] = (0, n.useState)(''),
          [q, X] = (0, n.useState)({ status: !1, id: '' }),
          [Q, Z] = (0, n.useState)(!1),
          [J, ee] = (0, n.useState)({ num: 0 }),
          [le, ie] = (0, n.useState)({ status: !1, imageId: '' });
        const oe = (e) => {
            var l;
            if ((Z(!0), ee({ ...J, num: 10 }), !e || 0 === e.length))
              return Z(!1), void ee({ ...J, num: 0 });
            const { size: i, sizeInKb: o } = (function (e) {
              const l = parseInt(Math.floor(Math.log(e) / Math.log(1024)), 10);
              return 0 === e
                ? '0 Byte'
                : {
                    size: `${Math.round(e / 1024 ** l, 2)} ${['Bytes', 'KB', 'MB', 'GB', 'TB'][l]}`,
                    sizeInKb: Math.round(e / 1024),
                  };
            })(null === (l = e[0]) || void 0 === l ? void 0 : l.size);
            o >= 1024 * W
              ? (Y(`${i} file size is too large - Max Limit ${W}MB`), Z(!1), ee({ ...J, num: 0 }))
              : (Y(''),
                Array.from(e).forEach((e) => {
                  const l = new FormData();
                  l.append('file', e),
                    console.log('Appending file to FormData:', e, l),
                    _.A.post(S, l, { headers: { Authorization: `Bearer ${G}` } })
                      .then((e) => {
                        a((l) => [...l, null === e || void 0 === e ? void 0 : e.data]),
                          Z(!1),
                          ee({ ...J, num: 100 }),
                          p && p(null === e || void 0 === e ? void 0 : e.public_id, 'add', e);
                      })
                      .catch((e) => {
                        Z(!1), ee({ ...J, num: 0 });
                      });
                }));
          },
          { getRootProps: ne, getInputProps: re } = (0, y.VB)({ multiple: !1, onDrop: oe }),
          te = async (e) => {
            try {
              X({ status: !0, id: e });
              const l = await (0, V.bE)(H, { public_id: e });
              ('ok' !== (null === l || void 0 === l ? void 0 : l.result) &&
                'not found' !== (null === l || void 0 === l ? void 0 : l.result) &&
                'File deleted successfully' !==
                  (null === l || void 0 === l ? void 0 : l.message)) ||
                (a(null === u || void 0 === u ? void 0 : u.filter((l) => l.public_id !== e)),
                k((0, N.P)({ type: 'success', message: 'File removed successfully' }))),
                X({ status: !1, id: e }),
                m &&
                  p &&
                  (null === l || void 0 === l ? void 0 : l.message) !==
                    `Error deleting file: ENOENT: no such file or directory, unlink '${e}'` &&
                  p(e, 'remove'),
                (null === l || void 0 === l ? void 0 : l.message) ===
                  `Error deleting file: ENOENT: no such file or directory, unlink '${e}'` &&
                  ie({ status: !0, imageId: e });
            } catch (l) {
              X({ status: !1, id: e }),
                k((0, N.P)({ type: 'error', message: 'Image delete fail, try again' }));
            }
          },
          se =
            u &&
            (null === (l = u[0]) || void 0 === l || null === (i = l.url) || void 0 === i
              ? void 0
              : i.split('.').pop().toLowerCase()),
          de = (e, l) => {
            const i = [...u],
              [o] = i.splice(e, 1);
            i.splice(l, 0, o), a(i);
          };
        return (0, $.jsxs)('div', {
          children: [
            (null === le || void 0 === le ? void 0 : le.status) &&
              (0, $.jsx)(B.A, {
                setOpen: ie,
                open: le,
                handleDeleteFromLocal: () => {
                  a(
                    null === u || void 0 === u
                      ? void 0
                      : u.filter(
                          (e) =>
                            e.public_id !== (null === le || void 0 === le ? void 0 : le.imageId)
                        )
                  ),
                    ie({ status: !1, imageId: '' }),
                    m && p && p(null === le || void 0 === le ? void 0 : le.imageId, 'remove');
                },
              }),
            !x && (null === u || void 0 === u ? void 0 : u.length) >= 1
              ? ''
              : (0, $.jsxs)($.Fragment, {
                  children: [
                    'standard' === (null === h || void 0 === h ? void 0 : h.type) &&
                      (0, $.jsx)(U.BF, {
                        handleRemoveImage: () => {
                          var e;
                          return te(null === (e = u[0]) || void 0 === e ? void 0 : e.public_id);
                        },
                        imagesPreview: u,
                        name: '',
                        maxSize: 1024 * W * 1024,
                        onDrop: (e) => {
                          oe(e), null === h || void 0 === h || h.handleDrop(e);
                        },
                        helperText: (0, $.jsxs)(v.A, {
                          variant: 'caption',
                          sx: {
                            mt: 3,
                            mx: 'auto',
                            display: 'block',
                            textAlign: 'center',
                            color: 'text.disabled',
                          },
                          children: [
                            'Allowed *.jpeg, *.jpg, *.png, *.gif',
                            (0, $.jsx)('br', {}),
                            ' max size of ',
                            (0, L.tm)(1024 * W * 1024),
                          ],
                        }),
                      }),
                    'basic' === (null === h || void 0 === h ? void 0 : h.type) &&
                      'banner' !== b &&
                      (0, $.jsxs)('div', {
                        ...ne(),
                        children: [
                          (0, $.jsx)('input', { ...re() }),
                          (0, $.jsxs)(c.A, {
                            flexDirection: 'row',
                            alignItems: 'center',
                            children: [
                              (0, $.jsxs)(s.A, {
                                variant: 'outlined',
                                color: 'inherit',
                                sx: { color: 'gray' },
                                children: [
                                  o || 'Select File',
                                  ' ',
                                  Q && (0, $.jsx)(z.A, { size: 14, sx: { mx: 1 } }),
                                ],
                              }),
                              K &&
                                (0, $.jsx)(I.A, {
                                  sx: { mx: 1 },
                                  label: K,
                                  color: 'error',
                                  variant: 'outlined',
                                }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
            'basic' === (null === h || void 0 === h ? void 0 : h.type) &&
              (null === u || void 0 === u ? void 0 : u.length) >= 1 &&
              !g &&
              (0, $.jsx)(c.A, {
                flexDirection: 'row',
                children:
                  null === u || void 0 === u
                    ? void 0
                    : u.map((e, l) =>
                        (0, $.jsxs)(
                          c.A,
                          {
                            sx: {
                              mt: 3,
                              width: '100%',
                              backgroundColor: 'ThreeDFace',
                              borderRadius: 1,
                              p: 1,
                            },
                            direction: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            mr: 2,
                            children: [
                              'pdf' === se
                                ? (0, $.jsxs)(c.A, {
                                    direction: 'row',
                                    alignItems: 'center',
                                    children: [
                                      (0, $.jsx)('img', {
                                        alt: null === e || void 0 === e ? void 0 : e.public_id,
                                        src: P,
                                        style: {
                                          width: '80px',
                                          height: '60px',
                                          objectFit: 'contain',
                                          filter:
                                            null !== q &&
                                            void 0 !== q &&
                                            q.status &&
                                            (null === q || void 0 === q ? void 0 : q.id) ===
                                              (null === e || void 0 === e ? void 0 : e.public_id)
                                              ? 'grayscale(1)'
                                              : 'none',
                                        },
                                      }),
                                      (0, $.jsx)(D.A, {
                                        sx: { display: 'flex', flexWrap: 'wrap', width: '30px' },
                                        children: (0, $.jsx)(v.A, {
                                          sx: { fontSize: '12px' },
                                          children: null === e || void 0 === e ? void 0 : e.url,
                                        }),
                                      }),
                                    ],
                                  })
                                : 'mp4' === se
                                  ? (0, $.jsxs)(c.A, {
                                      direction: 'row',
                                      alignItems: 'center',
                                      children: [
                                        (0, $.jsx)('img', {
                                          alt: null === e || void 0 === e ? void 0 : e.public_id,
                                          src: '/assets/icons/files/ic_video.svg',
                                          style: {
                                            width: '60px',
                                            height: '50px',
                                            objectFit: 'contain',
                                            filter:
                                              null !== q &&
                                              void 0 !== q &&
                                              q.status &&
                                              (null === q || void 0 === q ? void 0 : q.id) ===
                                                (null === e || void 0 === e ? void 0 : e.public_id)
                                                ? 'grayscale(1)'
                                                : 'none',
                                          },
                                        }),
                                        (0, $.jsx)(D.A, {
                                          sx: { display: 'flex', flexWrap: 'wrap', width: '30px' },
                                          children: (0, $.jsx)(v.A, {
                                            sx: { fontSize: '12px' },
                                            children: null === e || void 0 === e ? void 0 : e.url,
                                          }),
                                        }),
                                      ],
                                    })
                                  : 'jpeg' === se
                                    ? (0, $.jsx)(c.A, {
                                        direction: 'row',
                                        alignItems: 'center',
                                        children: (0, $.jsx)('img', {
                                          alt: null === e || void 0 === e ? void 0 : e.public_id,
                                          src: null === e || void 0 === e ? void 0 : e.url,
                                          style: {
                                            width: '80px',
                                            height: '60px',
                                            objectFit: 'contain',
                                            filter:
                                              null !== q &&
                                              void 0 !== q &&
                                              q.status &&
                                              (null === q || void 0 === q ? void 0 : q.id) ===
                                                (null === e || void 0 === e ? void 0 : e.public_id)
                                                ? 'grayscale(1)'
                                                : 'none',
                                          },
                                        }),
                                      })
                                    : (0, $.jsxs)(c.A, {
                                        direction: 'row',
                                        alignItems: 'center',
                                        children: [
                                          (0, $.jsx)('img', {
                                            alt: null === e || void 0 === e ? void 0 : e.public_id,
                                            src: '/assets/icons/files/ic_document.svg',
                                            style: {
                                              width: '60px',
                                              height: '50px',
                                              objectFit: 'contain',
                                              filter:
                                                null !== q &&
                                                void 0 !== q &&
                                                q.status &&
                                                (null === q || void 0 === q ? void 0 : q.id) ===
                                                  (null === e || void 0 === e
                                                    ? void 0
                                                    : e.public_id)
                                                  ? 'grayscale(1)'
                                                  : 'none',
                                            },
                                          }),
                                          (0, $.jsx)(D.A, {
                                            sx: {
                                              display: 'flex',
                                              flexWrap: 'wrap',
                                              width: '30px',
                                            },
                                            children: (0, $.jsx)(v.A, {
                                              sx: { fontSize: '12px' },
                                              children: null === e || void 0 === e ? void 0 : e.url,
                                            }),
                                          }),
                                        ],
                                      }),
                              null !== q &&
                              void 0 !== q &&
                              q.status &&
                              (null === q || void 0 === q ? void 0 : q.id) ===
                                (null === e || void 0 === e ? void 0 : e.public_id)
                                ? (0, $.jsx)(z.A, { size: 14, sx: { mx: 1 } })
                                : (0, $.jsx)(E.A, {
                                    onClick: () =>
                                      te(null === e || void 0 === e ? void 0 : e.public_id),
                                    color: 'error',
                                    sx: { width: 30, height: 30, mx: 1 },
                                    children: (0, $.jsx)(F.A, { fontSize: 'small' }),
                                  }),
                            ],
                          },
                          l
                        )
                      ),
              }),
            'basic' === (null === h || void 0 === h ? void 0 : h.type) &&
              'banner' === b &&
              (0, $.jsxs)($.Fragment, {
                children: [
                  (0, $.jsx)(C.Q, {
                    backend: w.t2,
                    children: (0, $.jsx)(M.Ay, {
                      item: !0,
                      container: !0,
                      spacing: 2,
                      children:
                        null === u || void 0 === u
                          ? void 0
                          : u.map((e, l) =>
                              (0, $.jsx)(
                                O,
                                {
                                  index: l,
                                  moveImage: de,
                                  img: e,
                                  handleRemove: te,
                                  deleteLoad: q,
                                  bannerTab: j,
                                },
                                e.public_id
                              )
                            ),
                    }),
                  }),
                  (0, $.jsx)(c.A, {
                    mt: 3,
                    sx: {
                      backgroundColor: '#DFE3E8',
                      borderRadius: 2,
                      width: 'mobile' === j ? '33%' : '50%',
                      p: 6,
                    },
                    children: (0, $.jsxs)('div', {
                      ...ne(),
                      children: [
                        (0, $.jsx)('input', { ...re() }),
                        (0, $.jsxs)(c.A, {
                          direction: 'column',
                          alignItems: 'center',
                          sx: { cursor: 'pointer' },
                          children: [
                            (0, $.jsx)(T.A, {
                              icon: 'ri:upload-cloud-2-line',
                              sx: { width: 50, height: 50 },
                            }),
                            (0, $.jsx)(v.A, {
                              textAlign: 'center',
                              variant: 'subtitle1',
                              py: 1,
                              children: 'Click or drop Images here to upload',
                            }),
                            !A &&
                              (0, $.jsx)(v.A, {
                                textAlign: 'center',
                                variant: 'body2',
                                color: '#637381',
                                pb: 1,
                                children:
                                  'mobile' === j
                                    ? 'Upload images with a 1:1 aspect ratio'
                                    : 'Upload images with a 16:5 aspect ratio',
                              }),
                            (0, $.jsxs)(s.A, {
                              variant: 'contained',
                              color: 'inherit',
                              size: 'small',
                              children: [
                                o || 'Upload Image',
                                ' ',
                                Q && (0, $.jsx)(z.A, { size: 14, sx: { mx: 1 } }),
                              ],
                            }),
                            K &&
                              (0, $.jsx)(I.A, {
                                sx: { mx: 1 },
                                label: K,
                                color: 'error',
                                variant: 'outlined',
                              }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
          ],
        });
      };
      H.defaultProps = { theme: { type: 'basic' } };
      const O = (e) => {
        let { bannerTab: l, img: i, deleteLoad: o, handleRemove: n, index: r, moveImage: t } = e;
        const s = 'IMAGE',
          [{ isDragging: d }, a] = (0, k.i)({
            type: s,
            item: { index: r },
            collect: (e) => ({ isDragging: e.isDragging() }),
          }),
          [, u] = (0, S.H)({
            accept: s,
            hover: (e) => {
              e.index !== r && (t(e.index, r), (e.index = r));
            },
          });
        return (0, $.jsx)(M.Ay, {
          item: !0,
          md: 'mobile' === l ? 4 : 6,
          children: (0, $.jsxs)(c.A, {
            position: 'relative',
            children: [
              (0, $.jsx)('img', {
                ref: (e) => a(u(e)),
                alt: null === i || void 0 === i ? void 0 : i.public_id,
                src: null === i || void 0 === i ? void 0 : i.url,
                style: {
                  aspectRatio: 'mobile' === l ? 1 : 16 / 9,
                  objectFit: 'cover',
                  borderRadius: 10,
                  cursor: 'grab',
                  opacity: d ? 0.5 : 1,
                  filter:
                    null !== o &&
                    void 0 !== o &&
                    o.status &&
                    (null === o || void 0 === o ? void 0 : o.id) ===
                      (null === i || void 0 === i ? void 0 : i.public_id)
                      ? 'grayscale(1)'
                      : 'none',
                },
              }),
              null !== o &&
              void 0 !== o &&
              o.status &&
              (null === o || void 0 === o ? void 0 : o.id) ===
                (null === i || void 0 === i ? void 0 : i.public_id)
                ? (0, $.jsx)(z.A, { size: 14, sx: { mx: 1 } })
                : (0, $.jsx)(D.A, {
                    position: 'absolute',
                    right: 0,
                    top: 5,
                    children: (0, $.jsx)(E.A, {
                      onClick: () => n(null === i || void 0 === i ? void 0 : i.public_id),
                      sx: { width: 30, height: 30, mx: 1, backgroundColor: '#DFE3E8' },
                      children: (0, $.jsx)(F.A, { fontSize: 'small', color: 'error' }),
                    }),
                  }),
            ],
          }),
        });
      };
      function W(e) {
        let { open: l, setOpen: i, isUpdate: _, setResourceData: y, setCategory: w } = e;
        const C = (0, d.A)(),
          k = (0, a.A)(C.breakpoints.down('md')),
          S = () => {
            i(!1), y({});
          },
          F = (0, r.wA)(),
          {
            loading: z,
            error: I,
            labModelList: D,
            courseList: E,
          } = (0, r.d4)((e) => ({
            loading: e.resource.loading,
            error: e.resource.error,
            labModelList: e.labModel.labModel,
            courseList: e.Course.course,
          })),
          M = (0, n.useMemo)(() => {
            var e;
            return (
              (null === _ || void 0 === _ || null === (e = _.lab_models) || void 0 === e
                ? void 0
                : e.map((e) => ({
                    label: (null === e || void 0 === e ? void 0 : e.title) || '',
                    value: (null === e || void 0 === e ? void 0 : e._id) || '',
                  }))) || []
            );
          }, [_]),
          R = (0, n.useMemo)(() => {
            var e;
            return (
              (null === _ || void 0 === _ || null === (e = _.courses) || void 0 === e
                ? void 0
                : e.map((e) => ({
                    label: (null === e || void 0 === e ? void 0 : e.title) || '',
                    value: (null === e || void 0 === e ? void 0 : e._id) || '',
                  }))) || []
            );
          }, [_]),
          [L, P] = (0, n.useState)(''),
          [T, B] = (0, n.useState)(''),
          [N, V] = (0, n.useState)(!1),
          [O, W] = (0, n.useState)([]),
          G = (0, n.useMemo)(
            () => ({
              title: (null === _ || void 0 === _ ? void 0 : _.title) || '',
              category: (null === _ || void 0 === _ ? void 0 : _.category) || '',
              media_type: (null === _ || void 0 === _ ? void 0 : _.media_type) || '',
              labmodels: M || [],
              courses: R || [],
              external_url: (null === _ || void 0 === _ ? void 0 : _.external_url) || '',
            }),
            [
              R,
              M,
              null === _ || void 0 === _ ? void 0 : _.media_type,
              null === _ || void 0 === _ ? void 0 : _.category,
              null === _ || void 0 === _ ? void 0 : _.title,
              null === _ || void 0 === _ ? void 0 : _.external_url,
            ]
          );
        (0, n.useEffect)(() => {
          var e, l;
          null !== _ &&
            void 0 !== _ &&
            _._id &&
            (V(null === _ || void 0 === _ ? void 0 : _.is_external_url),
            W(
              [
                {
                  public_id:
                    null === _ || void 0 === _ || null === (e = _.file_url) || void 0 === e
                      ? void 0
                      : e.public_id,
                  url:
                    null === _ || void 0 === _ || null === (l = _.file_url) || void 0 === l
                      ? void 0
                      : l.url,
                },
              ] || 0
            ));
        }, [_]),
          (0, n.useEffect)(() => {
            var e, l, i, o;
            !(
              (O[0] && void 0 === (null === (e = O[0]) || void 0 === e ? void 0 : e.public_id)) ||
              '' === (null === (l = O[0]) || void 0 === l ? void 0 : l.public_id)
            ) ||
              (void 0 !== (null === (i = O[0]) || void 0 === i ? void 0 : i.url) &&
                '' !== (null === (o = O[0]) || void 0 === o ? void 0 : o.url)) ||
              W([]);
          }, [O]);
        const K = [
          ...((null === D || void 0 === D ? void 0 : D.labModels) || []).map((e) => ({
            label: null === e || void 0 === e ? void 0 : e.title,
            value: null === e || void 0 === e ? void 0 : e._id,
          })),
        ];
        (0, n.useEffect)(() => {
          const e = { page: 1, search: L, limit: 10, dispatch: F };
          F((0, b.mf)(e));
        }, [F, L]);
        const Y = [
          ...((null === E || void 0 === E ? void 0 : E.courses) || []).map((e) => ({
            label: null === e || void 0 === e ? void 0 : e.title,
            value: null === e || void 0 === e ? void 0 : e._id,
          })),
        ];
        (0, n.useEffect)(() => {
          const e = { page: 1, search: T, limit: 10, dispatch: F };
          F((0, j.CC)(e));
        }, [F, T]);
        const q = (0, o.mN)({ defaultValues: G }),
          {
            handleSubmit: X,
            formState: { isSubmitting: Q },
            reset: Z,
            watch: J,
            control: ee,
            setValue: le,
          } = q,
          ie = () => {
            Z(G);
          },
          oe = J('category'),
          ne = J('external_url'),
          re = [
            { label: 'Select..', value: '' },
            { label: 'School', value: 'school' },
            { label: 'Course', value: 'course' },
            { label: 'Learning Center', value: 'learning_center' },
          ],
          te = [
            { label: 'Select..', value: '' },
            { label: 'Video', value: 'VIDEO' },
            { label: 'Pdf', value: 'PDF' },
            { label: 'Software', value: 'SOFTWARE' },
            { label: 'Other', value: 'OTHER' },
          ];
        (0, n.useEffect)(() => {
          N || le('external_url', '');
        }, [N, le]);
        const se = (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(c.A, {
                sx: { width: '100%', marginBottom: '15px' },
                spacing: 2,
                children:
                  I.message &&
                  (0, $.jsx)(u.A, {
                    severity: 'error',
                    children: null === I || void 0 === I ? void 0 : I.message,
                  }),
              }),
              (0, $.jsx)(c.A, {
                spacing: 2,
                direction: 'row',
                mb: '24px',
                children: (0, $.jsx)(U.o3, {
                  name: 'title',
                  type: 'text',
                  label: 'Title',
                  size: 'small',
                }),
              }),
              (0, $.jsx)(c.A, {
                spacing: 2,
                direction: 'row',
                mb: '24px',
                children: (0, $.jsx)(U.tX, {
                  native: !0,
                  name: 'category',
                  label: 'Category',
                  size: 'small',
                  required: !0,
                  InputLabelProps: { shrink: !0 },
                  children:
                    null === re || void 0 === re
                      ? void 0
                      : re.map((e) =>
                          (0, $.jsx)(
                            'option',
                            {
                              value: null === e || void 0 === e ? void 0 : e.value,
                              children: null === e || void 0 === e ? void 0 : e.label,
                            },
                            null === e || void 0 === e ? void 0 : e.value
                          )
                        ),
                }),
              }),
              'school' === oe &&
                (0, $.jsx)(c.A, {
                  spacing: 2,
                  direction: 'row',
                  mb: '24px',
                  children: (0, $.jsx)(U.pi, {
                    name: 'labmodels',
                    control: ee,
                    options: K,
                    defaultValue: M || [],
                    multiple: !0,
                    label: 'Lab Models',
                    handleTextFieldChange: (e) => {
                      P(e);
                    },
                    size: 'small',
                  }),
                }),
              'course' === oe &&
                (0, $.jsx)(c.A, {
                  spacing: 2,
                  direction: 'row',
                  mb: '24px',
                  children: (0, $.jsx)(U.pi, {
                    name: 'courses',
                    control: ee,
                    options: Y,
                    defaultValue: R || [],
                    multiple: !0,
                    label: 'Courses',
                    handleTextFieldChange: (e) => {
                      B(e);
                    },
                    size: 'small',
                  }),
                }),
              (0, $.jsx)(c.A, {
                spacing: 2,
                direction: 'row',
                mt: '30px',
                mb: '24px',
                children: (0, $.jsx)(U.tX, {
                  native: !0,
                  name: 'media_type',
                  label: 'File Type',
                  size: 'small',
                  required: !0,
                  InputLabelProps: { shrink: !0 },
                  children:
                    null === te || void 0 === te
                      ? void 0
                      : te.map((e) =>
                          (0, $.jsx)(
                            'option',
                            {
                              value: null === e || void 0 === e ? void 0 : e.value,
                              children: null === e || void 0 === e ? void 0 : e.label,
                            },
                            null === e || void 0 === e ? void 0 : e.value
                          )
                        ),
                }),
              }),
              !N &&
                (0, $.jsx)(c.A, {
                  my: 1,
                  children: (0, $.jsx)(H, {
                    uploadUrl: 'stemxpert',
                    setImagesPreview: W,
                    imagesPreview: O,
                    title: 'Upload File',
                    imageSize: 4,
                    isResource: !0,
                  }),
                }),
              O &&
                (null === O || void 0 === O ? void 0 : O.length) <= 0 &&
                (0, $.jsxs)(c.A, {
                  direction: 'row',
                  alignItems: 'center',
                  ml: 0.7,
                  mb: 1.5,
                  children: [
                    (0, $.jsx)(v.A, { variant: 'subtitle2', children: 'Is External Url ?' }),
                    (0, $.jsx)(x.A, {
                      name: 'is_external_url',
                      color: 'primary',
                      size: 'medium',
                      checked: N,
                      onChange: () => V(!N),
                    }),
                  ],
                }),
              N &&
                (0, $.jsx)(c.A, {
                  spacing: 2,
                  direction: 'row',
                  mb: '24px',
                  children: (0, $.jsx)(U.o3, {
                    name: 'external_url',
                    type: 'text',
                    size: 'small',
                    label: 'External Url',
                  }),
                }),
            ],
          }),
          de = X(async (e) => {
            var l, i;
            const o =
                null === e || void 0 === e || null === (l = e.labmodels) || void 0 === l
                  ? void 0
                  : l.map((e) => (null === e || void 0 === e ? void 0 : e.value)),
              n =
                null === e || void 0 === e || null === (i = e.courses) || void 0 === i
                  ? void 0
                  : i.map((e) => (null === e || void 0 === e ? void 0 : e.value)),
              r = {
                state: {
                  ...e,
                  file_url: (!N && O[0] && O[0]) || {},
                  is_external_url: N,
                  external_url: (N && (null === e || void 0 === e ? void 0 : e.external_url)) || '',
                  lab_models: o || [],
                  courses: n || [],
                },
                dispatch: F,
                handleClose: S,
                handleClear: ie,
                setCategory: w,
              };
            if (null !== _ && void 0 !== _ && _._id) {
              const l = {
                state: {
                  ...e,
                  file_url: (!N && O[0] && O[0]) || {},
                  is_external_url: N,
                  external_url: (N && (null === e || void 0 === e ? void 0 : e.external_url)) || '',
                  lab_models: o || [],
                  courses: n || [],
                },
                resourceId: null === _ || void 0 === _ ? void 0 : _._id,
                dispatch: F,
                handleClose: S,
                handleClear: ie,
                setCategory: w,
              };
              F((0, A.Ym)(l));
            } else F((0, A.Zg)(r));
          });
        return (0, $.jsx)('div', {
          children: (0, $.jsxs)(h.A, {
            fullScreen: k,
            open: l,
            onClose: S,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, $.jsx)(p.A, {
                id: 'responsive-dialog-title',
                children: null !== _ && void 0 !== _ && _._id ? 'Update Resource' : 'New Resource',
              }),
              (0, $.jsx)(m.A, {
                sx: { minWidth: '450px' },
                children: (0, $.jsxs)(f.A, {
                  methods: q,
                  onSubmit: de,
                  children: [
                    se,
                    (0, $.jsx)(c.A, {
                      direction: 'column',
                      children: (0, $.jsx)(g.A, {
                        sx: { mt: 2, p: 0, py: 5 },
                        children: (0, $.jsxs)(c.A, {
                          direction: 'row',
                          spacing: 1,
                          children: [
                            (0, $.jsx)(t.A, {
                              sx: { color: 'white', padding: '5px 20px' },
                              size: 'medium',
                              type: 'submit',
                              variant: 'contained',
                              color: 'primary',
                              loading: Q || z,
                              disabled:
                                (null === O || void 0 === O ? void 0 : O.length) <= 0 && !ne,
                              autoFocus: !0,
                              children: null !== _ && void 0 !== _ && _._id ? 'Update' : 'Create',
                            }),
                            (0, $.jsx)(s.A, { size: 'medium', onClick: S, children: 'Cancel' }),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
      }
    },
    90846: (e, l, i) => {
      i.d(l, { A: () => T });
      var o = i(96446),
        n = i(8555),
        r = i(74600),
        t = i(49633),
        s = i(60587),
        d = i(39336),
        a = i(94814),
        c = i(71716),
        u = i(90555),
        v = i(41132),
        x = i(77739),
        h = i(88446),
        p = i(94496),
        m = i(49161),
        g = i(98587),
        b = i(58168),
        j = i(65043),
        A = (i(30805), i(58387)),
        f = i(98610),
        _ = i(34535),
        y = i(98206),
        w = i(15294),
        C = i(86826),
        k = i(70579);
      const S = [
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
        F = { small: -16, medium: null },
        z = (0, _.Ay)('div', {
          name: 'MuiAvatarGroup',
          slot: 'Root',
          overridesResolver: (e, l) => (0, b.A)({ [`& .${C.A.avatar}`]: l.avatar }, l.root),
        })((e) => {
          let { theme: l, ownerState: i } = e;
          const o = i.spacing && void 0 !== F[i.spacing] ? F[i.spacing] : -i.spacing;
          return {
            [`& .${w.A.root}`]: {
              border: `2px solid ${(l.vars || l).palette.background.default}`,
              boxSizing: 'content-box',
              marginLeft: null != o ? o : -8,
              '&:last-child': { marginLeft: 0 },
            },
            display: 'flex',
            flexDirection: 'row-reverse',
          };
        }),
        I = j.forwardRef(function (e, l) {
          var i;
          const o = (0, y.b)({ props: e, name: 'MuiAvatarGroup' }),
            {
              children: n,
              className: r,
              component: t = 'div',
              componentsProps: d = {},
              max: a = 5,
              renderSurplus: c,
              slotProps: u = {},
              spacing: v = 'medium',
              total: x,
              variant: h = 'circular',
            } = o,
            p = (0, g.A)(o, S);
          let m = a < 2 ? 2 : a;
          const _ = (0, b.A)({}, o, { max: a, spacing: v, component: t, variant: h }),
            w = ((e) => {
              const { classes: l } = e;
              return (0, f.A)({ root: ['root'], avatar: ['avatar'] }, C.n, l);
            })(_),
            F = j.Children.toArray(n).filter((e) => j.isValidElement(e)),
            I = x || F.length;
          I === m && (m += 1), (m = Math.min(I + 1, m));
          const D = Math.min(F.length, m - 1),
            E = Math.max(I - m, I - D, 0),
            M = c ? c(E) : `+${E}`,
            R = null != (i = u.additionalAvatar) ? i : d.additionalAvatar;
          return (0, k.jsxs)(
            z,
            (0, b.A)({ as: t, ownerState: _, className: (0, A.A)(w.root, r), ref: l }, p, {
              children: [
                E
                  ? (0, k.jsx)(
                      s.A,
                      (0, b.A)({ variant: h }, R, {
                        className: (0, A.A)(w.avatar, null == R ? void 0 : R.className),
                        children: M,
                      })
                    )
                  : null,
                F.slice(0, D)
                  .reverse()
                  .map((e) =>
                    j.cloneElement(e, {
                      className: (0, A.A)(e.props.className, w.avatar),
                      variant: e.props.variant || h,
                    })
                  ),
              ],
            })
          );
        });
      var D = i(59229),
        E = i(13877),
        M = i(77804),
        R = i(86994),
        L = i(70074),
        P = i(40846);
      function T(e) {
        var l, i, g, b, j, A, f, _, y;
        let {
          folder: w,
          selected: S,
          onSelect: F,
          onDeleteRow: z,
          onEditRow: T,
          sx: U,
          isDeleteAllowed: B,
          isUpdateAllowed: N,
          ...V
        } = e;
        const $ = (0, D.C)(),
          H = (0, P.f)(),
          O = (0, D.C)(),
          { role: W } = (0, E.B)(),
          G = (0, k.jsx)(r.A, {
            direction: 'row',
            alignItems: 'center',
            sx: { top: 8, right: 8, position: 'absolute' },
            children:
              'super_admin' === W || 'member' === W
                ? (0, k.jsxs)(k.Fragment, {
                    children: [
                      (null === w || void 0 === w ? void 0 : w.is_external_url) &&
                        (0, k.jsx)(x.A, {
                          title: 'View',
                          children: (0, k.jsxs)('a', {
                            href: null === w || void 0 === w ? void 0 : w.external_url,
                            target: '_blank',
                            rel: 'noreferrer',
                            children: [
                              (0, k.jsx)(u.A, {
                                fontSize: 'medium',
                                sx: { color: 'black', mt: 0.5 },
                              }),
                              ' ',
                            ],
                          }),
                        }),
                      (0, k.jsx)(c.A, {
                        color: H.open ? 'inherit' : 'default',
                        onClick: H.onOpen,
                        children: (0, k.jsx)(M.A, { icon: 'eva:more-vertical-fill' }),
                      }),
                    ],
                  })
                : (0, k.jsx)(x.A, {
                    title: null !== w && void 0 !== w && w.is_external_url ? 'View' : 'Download',
                    children:
                      null !== w && void 0 !== w && w.is_external_url
                        ? (0, k.jsxs)(h.A, {
                            href: null === w || void 0 === w ? void 0 : w.external_url,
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
                              (0, k.jsx)(p.A, {
                                component: 'span',
                                sx: { marginRight: 1, mt: 1, textDecoration: 'inherit' },
                                children: 'Open Link',
                              }),
                              (0, k.jsx)(u.A, {
                                fontSize: 'medium',
                                sx: { mt: 1, color: '#637381' },
                              }),
                            ],
                          })
                        : (0, k.jsx)('a', {
                            href:
                              null === w ||
                              void 0 === w ||
                              null === (l = w.file_url) ||
                              void 0 === l
                                ? void 0
                                : l.url,
                            target: '_blank',
                            rel: 'noreferrer',
                            style: { textDecoration: 'none', color: 'black' },
                            children: (0, k.jsx)(c.A, {
                              color: 'inherit',
                              sx: {
                                backgroundColor: '#F0F6FF',
                                '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.08)' },
                              },
                              children: (0, k.jsx)(M.A, {
                                icon: 'material-symbols:download-sharp',
                                sx: { width: 30, height: 30 },
                              }),
                            }),
                          }),
                  }),
          }),
          K = (0, k.jsxs)(k.Fragment, {
            children: [
              'video' === (null === w || void 0 === w ? void 0 : w.file_type) &&
                (0, k.jsx)('a', {
                  href:
                    null === w || void 0 === w || null === (i = w.file_url) || void 0 === i
                      ? void 0
                      : i.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, k.jsx)(o.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_video.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'pdf' === (null === w || void 0 === w ? void 0 : w.file_type) &&
                (0, k.jsx)('a', {
                  href:
                    null === w || void 0 === w || null === (g = w.file_url) || void 0 === g
                      ? void 0
                      : g.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, k.jsx)(o.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_pdf.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'image' === (null === w || void 0 === w ? void 0 : w.file_type) &&
                (0, k.jsx)('a', {
                  href:
                    null === w || void 0 === w || null === (b = w.file_url) || void 0 === b
                      ? void 0
                      : b.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, k.jsx)(o.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_img.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'audio' === (null === w || void 0 === w ? void 0 : w.file_type) &&
                (0, k.jsx)('a', {
                  href:
                    null === w || void 0 === w || null === (j = w.file_url) || void 0 === j
                      ? void 0
                      : j.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, k.jsx)(o.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_audio.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'general' === (null === w || void 0 === w ? void 0 : w.file_type) &&
                (0, k.jsx)('a', {
                  href:
                    null === w || void 0 === w || null === (A = w.file_url) || void 0 === A
                      ? void 0
                      : A.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, k.jsx)(o.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_document.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              !(null !== w && void 0 !== w && w.file_type) &&
                (0, k.jsx)(x.A, {
                  title: null === w || void 0 === w ? void 0 : w.external_url,
                  children:
                    null !== w && void 0 !== w && w.external_url
                      ? (0, k.jsx)('a', {
                          href: null === w || void 0 === w ? void 0 : w.external_url,
                          target: '_blank',
                          rel: 'noreferrer',
                          children: (0, k.jsx)(m.A, {
                            sx: { width: 36, height: 36, color: '#3F51B5' },
                          }),
                        })
                      : (0, k.jsx)(m.A, { sx: { width: 36, height: 36, color: '#3F51B5' } }),
                }),
            ],
          }),
          Y = (0, k.jsx)(R.A, { variant: 'subtitle1', line: 2, children: w.title }),
          q = (0, k.jsx)(I, {
            max: 3,
            sx: {
              [`& .${C.A.avatar}`]: { width: 24, height: 24, '&:first-of-type': { fontSize: 12 } },
            },
            children:
              null === (f = w.shared) || void 0 === f
                ? void 0
                : f.map((e) => (0, k.jsx)(s.A, { alt: e.name, src: e.avatarUrl }, e.id)),
          });
        return (0, k.jsxs)(k.Fragment, {
          children: [
            (0, k.jsxs)(r.A, {
              component: n.A,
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
                ...(($.value || S) && {
                  bgcolor: 'background.paper',
                  boxShadow: (e) => e.customShadows.z20,
                }),
                ...U,
              },
              ...V,
              children: [
                (0, k.jsx)(o.A, { onMouseEnter: $.onTrue, onMouseLeave: $.onFalse, children: K }),
                G,
                Y,
                !(
                  null === w ||
                  void 0 === w ||
                  null === (_ = w.shared) ||
                  void 0 === _ ||
                  !_.length
                ) && q,
              ],
            }),
            (0, k.jsxs)(P.A, {
              open: H.open,
              onClose: H.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: [
                !(null !== w && void 0 !== w && w.is_external_url) &&
                  (0, k.jsx)('a', {
                    href:
                      null === w || void 0 === w || null === (y = w.file_url) || void 0 === y
                        ? void 0
                        : y.url,
                    target: '_blank',
                    rel: 'noreferrer',
                    style: { textDecoration: 'none', color: 'black' },
                    children: (0, k.jsxs)(a.A, { children: [(0, k.jsx)(v.A, {}), 'Download'] }),
                  }),
                (0, k.jsx)(x.A, {
                  title: N ? 'Edit' : "You don't have permission",
                  children: (0, k.jsx)('span', {
                    children: (0, k.jsxs)(a.A, {
                      disabled: !N,
                      onClick: () => {
                        H.onClose(), T();
                      },
                      children: [(0, k.jsx)(M.A, { icon: 'solar:pen-bold' }), 'Edit'],
                    }),
                  }),
                }),
                (0, k.jsx)(d.A, { sx: { borderStyle: 'dashed' } }),
                (0, k.jsx)(x.A, {
                  title: B ? 'Delete' : "You don't have permission",
                  children: (0, k.jsx)('span', {
                    children: (0, k.jsxs)(a.A, {
                      disabled: !B,
                      onClick: () => {
                        z(), H.onClose();
                      },
                      sx: { color: 'error.main' },
                      children: [(0, k.jsx)(M.A, { icon: 'solar:trash-bin-trash-bold' }), 'Delete'],
                    }),
                  }),
                }),
              ],
            }),
            (0, k.jsx)(L.T, {
              open: O.value,
              onClose: O.onFalse,
              title: 'Delete',
              content: 'Are you sure want to delete?',
              action: (0, k.jsx)(t.A, { variant: 'contained', color: 'error', children: 'Delete' }),
            }),
          ],
        });
      }
    },
    50402: (e, l, i) => {
      i.d(l, { A: () => c });
      i(65043);
      var o = i(38246),
        n = i(83462),
        r = i(4219),
        t = i(35316),
        s = i(29347),
        d = i(49633),
        a = i(70579);
      function c(e) {
        let {
          open: l,
          setOpen: i,
          onClose: c,
          content: u,
          onConfirmClick: v,
          title: x,
          loading: h,
        } = e;
        return (0, a.jsxs)(n.A, {
          open: l,
          onClose: c,
          'aria-labelledby': 'confirm-dialog-title',
          maxWidth: 'sm',
          fullWidth: !0,
          children: [
            (0, a.jsx)(r.A, { id: 'confirm-dialog-title', children: x || 'Confirm Action' }),
            (0, a.jsx)(t.A, { children: u || 'Are you sure you want to proceed' }),
            (0, a.jsxs)(s.A, {
              children: [
                (0, a.jsx)(d.A, { onClick: c, children: 'Cancel' }),
                (0, a.jsx)(o.A, {
                  loading: h,
                  onClick: v,
                  color: 'error',
                  variant: 'contained',
                  children: 'Confirm',
                }),
              ],
            }),
          ],
        });
      }
    },
    49161: (e, l, i) => {
      var o = i(24994);
      l.A = void 0;
      var n = o(i(40039)),
        r = i(70579);
      l.A = (0, n.default)(
        (0, r.jsx)('path', {
          d: 'M2 12.5C2 9.46 4.46 7 7.5 7H18c2.21 0 4 1.79 4 4s-1.79 4-4 4H9.5C8.12 15 7 13.88 7 12.5S8.12 10 9.5 10H17v2H9.41c-.55 0-.55 1 0 1H18c1.1 0 2-.9 2-2s-.9-2-2-2H7.5C5.57 9 4 10.57 4 12.5S5.57 16 7.5 16H17v2H7.5C4.46 18 2 15.54 2 12.5',
        }),
        'Attachment'
      );
    },
    90555: (e, l, i) => {
      var o = i(24994);
      l.A = void 0;
      var n = o(i(40039)),
        r = i(70579);
      l.A = (0, n.default)(
        (0, r.jsx)('path', {
          d: 'M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3z',
        }),
        'Launch'
      );
    },
  },
]);
//# sourceMappingURL=9275.9ab00c37.chunk.js.map
