"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [8824],
  {
    10663: (e, a, t) => {
      t.d(a, {
        SQ: () => A,
        v7: () => L,
        Er: () => h,
        u9: () => S,
        pD: () => m,
        tI: () => U,
        FZ: () => E,
        xm: () => j,
        Qo: () => k,
        j7: () => I,
        K5: () => D,
        $x: () => eo,
        Gs: () => F,
        jK: () => H,
        pr: () => T,
        no: () => er,
        ko: () => $,
        RT: () => ea,
        y6: () => ee,
        ol: () => X,
        jy: () => K,
        z: () => N,
        $W: () => z,
        tw: () => V,
        nq: () => c,
        yI: () => el,
        Hk: () => B,
        Pk: () => P,
        tr: () => _,
        Gg: () => es,
        YC: () => b,
        Xw: () => O,
        Bj: () => R,
        Nk: () => J,
        DV: () => G,
        UM: () => q,
        Zy: () => W,
        LL: () => Q,
        UC: () => Z,
        Sx: () => en,
        s: () => u,
        PZ: () => g,
        tH: () => f,
        x7: () => p,
        hk: () => w,
        Hn: () => C,
        D: () => y,
      });
      var r = t(59185),
        s = t(28035);
      let o = (e) => {
          let a = r.A.create({
            baseURL: e,
            headers: { "Content-Type": "application/json" },
          });
          return (
            a.interceptors.request.use((e) => {
              let a = localStorage.getItem("token"),
                t = {
                  user_id: (0, s.gL)()?.user_id || 0,
                  platform: 3,
                  Version: 1,
                  app_id: 0x698f07e3,
                };
              return (
                a && (t.Authorization = `Bearer ${a}`),
                (e.headers = { ...e.headers, ...t }),
                e
              );
            }),
            a.interceptors.response.use(
              (e) => {
                let a = e?.data;
                return (
                  a?.success === !1 &&
                    [
                      "1110002",
                      "1110003",
                      "1110004",
                      "1110005",
                      "1110006",
                      "1110007",
                    ].includes(a?.responseCode) &&
                    (localStorage.clear(), (window.location.href = "/")),
                  e
                );
              },
              (e) => (
                e?.response?.status === 4000 &&
                  (localStorage.clear(), (window.location.href = "/")),
                Promise.reject(e)
              ),
            ),
            a
          );
        };
        let ga = (e) => {
          let a = r.A.create({
            baseURL: e,
            headers: { "Content-Type": "application/json" },
          });
          return (
            a.interceptors.response.use(
              (e) => {
                let a = e?.data;
                return (
                  a?.success === !1 &&
                    [
                      "1110002",
                      "1110003",
                      "1110004",
                      "1110005",
                      "1110006",
                      "1110007",
                    ].includes(a?.responseCode) &&
                    (localStorage.clear(), (window.location.href = "/")),
                  e
                );
              },
              (e) => (
                e?.response?.status === 4000 &&
                  (localStorage.clear(), (window.location.href = "/")),
                Promise.reject(e)
              ),
            ),
            a
          );
        },
        n = o("https://auth.nexttoppers.com"),
        l = o("https://course.nexttoppers.com"),
        dh = o("https://apinexjeet.wasmer.app"),
        d = o("https://payment.nexttoppers.com"),
        i = o("https://home.nexttoppers.com"),
        gaa = o("https://eduvibe-nt-api.wasmer.app"),
        c = async (e) => await n.post("auth/forgot-password", e),
        u = (e) => n.post("/auth/login", e),
        g = (e) => n.get("/auth/logout", e),
        p = (e) => n.post("/auth/signup", e),
        h = (e) => n.post("/auth/check-user", e),
        y = (e) => n.post("/auth/verify-otp", e),
        f = (e) => n.post("/auth/reset-password", e),
        w = () => n.get("/auth/signup_form"),
        m = () => n.get("/auth/countries"),
        C = ({ country_id: e }) => n.get(`/auth/states?country_id=${e}`),
        S = ({ state_id: e }) => n.get(`/auth/cities?state_id=${e}`),
        A = () => n.get("/auth/app-setting"),
        L = () => n.get("/auth/change-detector"),
        v = "home/",
        _ = async (e) => await i.post(v + "content", e),
        P = async (e) =>
          await i.get(
            v + `search?keyword=${e.keyword}&page=${e.page}&limit=${e.limit}`,
          ),
        k = async (e) => await i.get(v + "blog-category"),
        D = async (e) => await i.post(v + "blog-lists", e),
        I = async (e) => await i.get(v + `blog-details?slug=${e?.slug}`),
        x = "course/",
        E = async (e) => await l.post(x + "all-course", e),
        $ = async (e) => await l.post(x + "course-details", e),
        T = async (e) => await l.post(x + "all-content", e),
        O = async (e) =>
          await l.get(
            x + `mycourses?type=${e?.type}&page=${e?.page}&limit=${e?.limit}`,
          ),
        b = async (e) => await l.post(x + "classes", e),
        j = async (e) => await l.post(x + "reviews", e),
        q = async (e) => await l.post(x + "save-review", e),
        z = async (e) =>
          await l.delete(
            x +
              `delete-review?review_id=${e.review_id}&course_id=${e.course_id}`,
          ),
        F = async (e) =>
          await gaa.get(
              `content-details/?content_id=${e.content_id}&course_id=${e.course_id}`,
          ),
        U = async (e) => await l.post(x + "add-video-time-bookmark", e),
        N = async (e) => await l.post(x + "delete-video-time-bookmark", e),
        R = async (e) => await l.get(x + `myorders?page=${e?.page}`),
        H = async (e) =>
          await l.get(
            x + `content-resources?content_id=${e?.content_id}&page=1`,
          ),
        V = async (e) =>
          await l.get(
            x +
              `educator-details?educator_id=${e?.educator_id}&page=${e?.page}&paging_type=${e?.paging_type}`,
          ),
        Y = "user/",
        J = async (e) => await n.get(Y + "my-profile", e),
        Z = async (e) => await n.post(Y + "update-profile", e),
        G = async (e) => await n.post(Y + "save-address", e),
        B = async (e) => await n.get(Y + "address", e),
        K = async (e) =>
          await n.delete(Y + `delete-address?address_id=${e.address_id}`),
        Q = async (e) => await n.post(Y + "update-address", e),
        W = async (e) =>
          await n.post(Y + `set-default?address_id=${e.address_id}`),
        M = "current-affairs/",
        X = async (e) => n.get(M + "categories", e),
        ee = async (e) =>
          n.get(
            M +
              `current-affairs-list?category_id=${e?.category_id}&page=${e?.page}&limit=${e?.limit || ""}&keyword=${e?.keyword || ""}`,
          ),
        ea = async (e) =>
          n.get(
            M +
              `current-affairs-detail?current_affair_id=${e?.current_affair_id}`,
          ),
        et = "payment/",
        er = async (e) => d.post(et + "course-coupons", e),
        es = async (e) => d.post(et + "initialize-payment", e),
        eo = async (e) => d.post(et + "complete-payment", e),
        en = async (e) => d.post(et + "verify-coupons", e),
        el = async (e) => d.post(et + "free-payment", e);
    },
    28035: (e, a, t) => {
      t.d(a, { gL: () => s });
      var r = t(19253);
      let s = (e) => {
        try {
          let e = localStorage.getItem("token");
          return (0, r.s)(e);
        } catch {
          return null;
        }
      };
    },
    49993: (e, a, t) => {
      (t.d(a, { Yb: () => o, zz: () => r, NU: () => s }), t(72994));
      let r = (e, a) => {
          let t = e.get(a);
          if (t) return t;
          let r = ((e) => {
            let a = sessionStorage.getItem(e);
            if (!a) return null;
            let t = JSON.parse(a);
            return Date.now() > t.expiry
              ? (sessionStorage.removeItem(e), null)
              : t.value;
          })(a);
          return r ? (e.set(a, r), r) : null;
        },
        s = (e, a, t, r) => {
          let s;
          (e.set(a, t),
            (s = { value: t, expiry: Date.now() + r }),
            sessionStorage.setItem(a, JSON.stringify(s)));
        },
        o = (e, a) => {
          (e.clear(),
            Object.keys(sessionStorage).forEach((e) => {
              e.startsWith(a) && sessionStorage.removeItem(e);
            }));
        };
    },
    50121: (e, a, t) => {
      t.d(a, { O: () => i });
      var r = t(10663);
      let s = "GLOBAL_CHANGE_DETECTOR",
        o = () => {
          let e = localStorage.getItem(s);
          return e ? JSON.parse(e) : null;
        };
      var n = t(72994),
        l = t(49993);
      let d = 0,
        i = async () => {
          let e = Date.now();
          if (e - d < 3e4) return o();
          try {
            let a = await (0, r.v7)(),
              t = a?.data?.data;
            if (!t) return o();
            let i = o(),
              c = ((e, a) => {
                let t = { home: !1, courses: [], splash: !1 };
                if (!e)
                  return (
                    (t.home = !0),
                    (t.splash = !0),
                    (t.courses = Object.keys(a?.courses || {})),
                    t
                  );
                (e.home != a.home && (t.home = !0),
                  e.current_version != a.current_version && (t.splash = !0));
                let r = e.courses || {},
                  s = a.courses || {};
                return (
                  Object.keys(s).forEach((e) => {
                    r[e] != s[e] && t.courses.push(e);
                  }),
                  t
                );
              })(i, t);
            return (
              (c.home || c.splash || c.courses.length > 0) &&
                (c.home && (0, l.Yb)(n.A.homeContentCache, "home_"),
                c.splash && (0, l.Yb)(n.A.myProfileCache, "appSetting_"),
                c.courses.length > 0 &&
                  c.courses.forEach((e) => {
                    (0, l.Yb)(n.A.courseDetailCache, `courseDetail_${e}`);
                  })),
              localStorage.setItem(s, JSON.stringify(t)),
              (d = e),
              t
            );
          } catch (e) {
            return (console.error("Change detector failed", e), o());
          }
        };
    },
    58824: (e, a, t) => {
      t.d(a, {
        Ay: () => x,
        E_: () => p,
        Lx: () => i,
        MS: () => D,
        RY: () => u,
        V3: () => w,
        W_: () => m,
        Zv: () => h,
        a8: () => f,
        fB: () => S,
        lV: () => _,
        mG: () => c,
        ri: () => L,
        tC: () => I,
        wO: () => k,
        x8: () => g,
        y4: () => C,
        zb: () => y,
      });
      var r = t(93769),
        s = t(10663),
        o = t(64567),
        n = t(83251),
        l = t(72994),
        d = t(49993);
      t(50121);
      let i = (0, r.zD)("auth/loginUser", async (e, { rejectWithValue: a }) => {
          try {
            let a = (await (0, s.s)(e)).data;
            if (a?.data) {
              let e = a?.data?.accessToken,
                t = a?.data?.refreshToken,
                r = a?.data;
              (e && o.A.setToken(e),
                t && o.A.setRefreshToken(t),
                r && o.A.setCred(r),
                r && o.A.setUserId(r?.id));
            }
            return a;
          } catch (e) {
            if (e?.response?.status == 404) return null;
            return a(e.response?.data?.message || "Login Failed");
          }
        }),
        c = (0, r.zD)(
          "auth/checkuser",
          async ({ ...e }, { rejectWithValue: a }) => {
            try {
              return (await (0, s.Er)({ ...e })).data;
            } catch (e) {
              if (e?.response?.status == 404) return null;
              return a(e.response?.data?.message || "Failed to send OTP");
            }
          },
        ),
        u = (0, r.zD)(
          "auth/verifyOtp",
          async ({ ...e }, { rejectWithValue: a }) => {
            try {
              let a = (await (0, s.D)({ ...e })).data;
              if (a?.data) {
                let e = a?.data?.accessToken,
                  t = a?.data?.refreshToken,
                  r = a?.data;
                (e && o.A.setToken(e),
                  t && o.A.setRefreshToken(t),
                  r && o.A.setCred(r));
              }
              return a;
            } catch (e) {
              return a(e.response?.data?.message || "OTP verification failed");
            }
          },
        ),
        g = (0, r.zD)("auth/signupForm", async (e, { rejectWithValue: a }) => {
          try {
            return (await (0, s.hk)()).data;
          } catch (e) {
            return a(e.response?.data?.message || "Failed to get Signup Form");
          }
        }),
        p = (0, r.zD)(
          "auth/signupUser",
          async ({ ...e }, { rejectWithValue: a }) => {
            try {
              let a = (await (0, s.x7)({ ...e })).data;
              if (a?.data) {
                let e = a?.data?.accessToken,
                  t = a?.data;
                (e && o.A.setToken(e), t && o.A.setCred(t));
              }
              return a;
            } catch (e) {
              return a(e.response?.data?.message || "failed to sign up");
            }
          },
        ),
        h = (0, r.zD)(
          "auth/fetchCountries",
          async (e, { rejectWithValue: a }) => {
            try {
              return (await (0, s.pD)()).data;
            } catch (e) {
              return a(
                e.response?.data?.message || "Failed to fetch countries",
              );
            }
          },
        ),
        y = (0, r.zD)(
          "auth/fetchStates",
          async ({ country_id: e }, { rejectWithValue: a }) => {
            try {
              let a = `states_${e}`,
                t = (0, d.zz)(l.A.stateListCache, a);
              if (t) return (console.log("STATES CACHE HIT:", a), t);
              let r = await (0, s.Hn)({ country_id: e }),
                o = r.data?.data || [];
              return ((0, d.NU)(l.A.stateListCache, a, o, 216e5), o);
            } catch (e) {
              return a(e.response?.data?.message || "Failed to fetch states");
            }
          },
        ),
        f = (0, r.zD)(
          "auth/fetchCities",
          async ({ state_id: e }, { rejectWithValue: a }) => {
            try {
              let a = `cities_${e}`,
                t = (0, d.zz)(l.A.cityListCache, a);
              if (t) return (console.log("CITIES CACHE HIT:", a), t);
              console.log("CITIES API HIT:", a);
              let r = await (0, s.u9)({ state_id: e }),
                o = r.data?.data || [];
              return ((0, d.NU)(l.A.cityListCache, a, o, 216e5), o);
            } catch (e) {
              return a(e.response?.data?.message || "Failed to fetch cities");
            }
          },
        ),
        w = (0, n.A)({
          typePrefix: "auth/appSetting",
          apiCall: s.SQ,
          cache: l.A.appSettingCache,
          getVersion: (e) => e?.splash || e?.current_version,
          getKey: () => "appSetting",
          ttl: 72e5,
          wrapData: !1,
        }),
        m = (0, r.zD)(
          "auth/resetPassword",
          async (e, { rejectWithValue: a }) => {
            try {
              return (await (0, s.tH)(e)).data;
            } catch (e) {
              return a(e.response?.data?.message || "failed to reset password");
            }
          },
        ),
        C = (0, r.zD)("auth/logoutUser", async (e, { rejectWithValue: a }) => {
          try {
            let e = await (0, s.PZ)();
            if (!e?.data?.success || err?.response?.status === 404)
              return (o.A.clearAllAuth(), null);
            return (o.A.clearAllAuth(), e.data);
          } catch (e) {
            if (e?.response?.status === 404) return (o.A.clearAllAuth(), null);
            return (
              o.A.clearAllAuth(),
              a(e.response?.data?.message || "Logout failed")
            );
          }
        }),
        S = (0, r.zD)(
          "auth/forgot-password",
          async (e, { rejectWithValue: a }) => {
            try {
              let a = await (0, s.nq)(e);
              return a?.data;
            } catch (e) {
              return a(e);
            }
          },
        ),
        A = (0, r.Z0)({
          name: "auth",
          initialState: {
            data: null,
            dataLoading: !1,
            loginLoading: !1,
            error: null,
            appSettings: null,
            appsettingloading: !1,
            signupForms: null,
            signupformLoading: !1,
            signupUsers: null,
            signupuserLoading: !1,
            userCheck: null,
            usercheckLoading: !1,
            countries: null,
            newPassword: null,
            states: [],
            cities: [],
            passwordLoading: !1,
            verifyOtpData: null,
            otpVerifyLoading: !1,
            success: null,
            resetPasswordData: null,
            resetPasswordLoading: !1,
            resetPasswordError: !1,
            forgetPasswordData: null,
            forgetPasswordLoading: !1,
            forgetPasswordError: !1,
          },
          reducers: {
            logout: (e) => {
              ((e.data = null),
                (e.profile = null),
                o.A.clearAllAuth(),
                sessionStorage.clear(),
                Object.values(l.A).forEach((e) => {
                  e?.clear && e.clear();
                }));
            },
            clearError(e) {
              e.error = null;
            },
            resetCities(e) {
              e.cities = [];
            },
            resetState(e) {
              e.states = [];
            },
            resetVerifyOtpData: (e) => {
              e.verifyOtpData = null;
            },
            resetPasswordState: (e) => {
              ((e.resetPasswordData = null),
                (e.resetPasswordLoading = !1),
                (e.resetPasswordError = !1));
            },
            resetForgetPasswordState: (e) => {
              ((e.forgetPasswordData = null),
                (e.forgetPasswordLoading = !1),
                (e.forgetPasswordError = !1));
            },
          },
          extraReducers: (e) => {
            e.addCase(i.pending, (e) => {
              ((e.loginLoading = !0), (e.error = null));
            })
              .addCase(i.fulfilled, (e, a) => {
                ((e.loginLoading = !1),
                  (e.data = a.payload?.data || null),
                  sessionStorage.clear(),
                  Object.values(l.A).forEach((e) => {
                    e?.clear && e.clear();
                  }));
              })
              .addCase(i.rejected, (e, a) => {
                ((e.loginLoading = !1), (e.error = a.payload));
              })
              .addCase(S.pending, (e) => {
                ((e.forgetPasswordData = null),
                  (e.forgetPasswordLoading = !0),
                  (e.forgetPasswordError = !1));
              })
              .addCase(S.fulfilled, (e, a) => {
                ((e.forgetPasswordData = a.payload),
                  (e.forgetPasswordLoading = !1),
                  (e.forgetPasswordError = !1));
              })
              .addCase(S.rejected, (e) => {
                ((e.forgetPasswordData = null),
                  (e.forgetPasswordLoading = !1),
                  (e.forgetPasswordError = !0));
              })
              .addCase(c.pending, (e) => {
                e.usercheckLoading = !0;
              })
              .addCase(c.fulfilled, (e, a) => {
                ((e.usercheckLoading = !1),
                  (e.userCheck = a.payload?.data || a.payload));
              })
              .addCase(c.rejected, (e, a) => {
                ((e.usercheckLoading = !1), (e.error = a.payload));
              })
              .addCase(u.pending, (e) => {
                e.otpVerifyLoading = !0;
              })
              .addCase(u.fulfilled, (e, a) => {
                ((e.otpVerifyLoading = !1),
                  (e.data = a.payload?.data || null),
                  (e.verifyOtpData = a?.payload),
                  sessionStorage.clear(),
                  Object.values(l.A).forEach((e) => {
                    e?.clear && e.clear();
                  }));
              })
              .addCase(u.rejected, (e, a) => {
                ((e.otpVerifyLoading = !1), (e.error = a.payload));
              })
              .addCase(g.pending, (e) => {
                e.signupformLoading = !0;
              })
              .addCase(g.fulfilled, (e, a) => {
                ((e.signupformLoading = !1), (e.signupForms = a.payload));
              })
              .addCase(g.rejected, (e, a) => {
                ((e.signupformLoading = !1), (e.signupForms = a.error));
              })
              .addCase(p.pending, (e) => {
                e.signupuserLoading = !0;
              })
              .addCase(p.fulfilled, (e, a) => {
                ((e.signupuserLoading = !1),
                  (e.signupUsers = a.payload),
                  sessionStorage.clear(),
                  Object.values(l.A).forEach((e) => {
                    e?.clear && e.clear();
                  }));
              })
              .addCase(p.rejected, (e, a) => {
                ((e.signupuserLoading = !1), (e.signupUsers = a.error));
              })
              .addCase(h.pending, (e) => {
                ((e.loading = !0), (e.error = null));
              })
              .addCase(h.fulfilled, (e, a) => {
                ((e.loading = !1), (e.countries = a.payload));
              })
              .addCase(h.rejected, (e, a) => {
                ((e.loading = !1), (e.error = a.payload));
              })
              .addCase(y.pending, (e) => {
                ((e.loading = !0), (e.error = null));
              })
              .addCase(y.fulfilled, (e, a) => {
                ((e.loading = !1), (e.states = a.payload));
              })
              .addCase(y.rejected, (e, a) => {
                ((e.loading = !1), (e.error = a.payload));
              })
              .addCase(f.pending, (e) => {
                ((e.loading = !0), (e.error = null));
              })
              .addCase(f.fulfilled, (e, a) => {
                ((e.loading = !1), (e.cities = a.payload));
              })
              .addCase(f.rejected, (e, a) => {
                ((e.loading = !1), (e.error = a.payload));
              })
              .addCase(w.pending, (e, a) => {
                e.appsettingloading = !0;
              })
              .addCase(w.fulfilled, (e, a) => {
                ((e.appSettings = a.payload), (e.appsettingloading = !1));
              })
              .addCase(m.pending, (e) => {
                ((e.passwordLoading = !0),
                  (e.resetPasswordData = null),
                  (e.resetPasswordLoading = !0));
              })
              .addCase(m.fulfilled, (e, a) => {
                ((e.passwordLoading = !1),
                  (e.newPassword = a.payload),
                  (e.resetPasswordData = a?.payload),
                  (e.resetPasswordLoading = !1));
              })
              .addCase(m.rejected, (e, a) => {
                ((e.passwordLoading = !1),
                  (e.newPassword = a.payload),
                  (e.resetPasswordData = null),
                  (e.resetPasswordLoading = !1));
              })
              .addCase(C.pending, (e) => {
                e.loading = !0;
              })
              .addCase(C.fulfilled, (e, a) => {
                ((e.loading = !1),
                  (e.data = null),
                  (e.profile = null),
                  o.A.clearAllAuth(),
                  sessionStorage.clear(),
                  Object.values(l.A).forEach((e) => {
                    e?.clear && e.clear();
                  }));
              })
              .addCase(C.rejected, (e, a) => {
                ((e.loading = !1),
                  o.A.clearAllAuth(),
                  (e.data = null),
                  (e.profile = null),
                  (e.error =
                    a.payload?.message || a.error?.message || "Logout failed"));
              });
          },
        }),
        {
          logout: L,
          clearError: v,
          resetCities: _,
          resetState: P,
          resetVerifyOtpData: k,
          resetPasswordState: D,
          resetForgetPasswordState: I,
        } = A.actions,
        x = A.reducer;
    },
    64567: (e, a, t) => {
      t.d(a, { A: () => n });
      let r = "token",
        s = "refresh_token",
        o = "cred",
        n = {
          getToken() {
            try {
              return localStorage.getItem(r);
            } catch {
              return null;
            }
          },
          setToken(e) {
            try {
              e && localStorage.setItem(r, e);
            } catch {}
          },
          setUserId(e) {
            try {
              e && localStorage.setItem(KEY_USERID, userId);
            } catch {}
          },
          getRefreshToken() {
            try {
              return localStorage.getItem(s);
            } catch {
              return null;
            }
          },
          setRefreshToken(e) {
            try {
              e && localStorage.setItem(s, e);
            } catch {}
          },
          getCred() {
            try {
              return (
                ((e) => {
                  try {
                    return JSON.parse(e);
                  } catch (e) {
                    return null;
                  }
                })(localStorage.getItem(o)) || {}
              );
            } catch {
              return {};
            }
          },
          setCred(e) {
            try {
              localStorage.setItem(o, JSON.stringify(e || {}));
            } catch {}
          },
          clearAllAuth() {
            try {
              (localStorage.removeItem(r),
                localStorage.removeItem(s),
                localStorage.removeItem(o),
                sessionStorage.removeItem("blogPath"),
                sessionStorage.removeItem("coursePath"),
                sessionStorage.removeItem("eduPath"),
                sessionStorage.removeItem("eduPath_pr"),
                sessionStorage.removeItem("popup_banner"),
                sessionStorage.removeItem("prevPath"));
            } catch {}
          },
        };
    },
    72994: (e, a, t) => {
      t.d(a, { A: () => s });
      var r = t(42039);
      let s = {
        courseCache: new r.q({ max: 80, ttl: 6e5 }),
        FreeCourseCache: new r.q({ max: 80, ttl: 6e5 }),
        courseDetailCache: new r.q({ max: 80, ttl: 72e5 }),
        courseContentCache: new r.q({ max: 80, ttl: 6e5 }),
        courseContentDetailCache: new r.q({ max: 80, ttl: 18e5 }),
        appSettingCache: new r.q({ max: 80, ttl: 72e5 }),
        liveClassCache: new r.q({ max: 80, ttl: 6e5 }),
        myCourseCache: new r.q({ max: 80, ttl: 72e5 }),
        allReviewCache: new r.q({ max: 80, ttl: 6e5 }),
        currentAffairCache: new r.q({ max: 20, ttl: 6e5 }),
        pollResultCache: new r.q({ max: 30, ttl: 36e5 }),
        homeContentCache: new r.q({ max: 30, ttl: 72e5 }),
        blogCategoryCache: new r.q({ max: 30, ttl: 36e5 }),
        blogListCache: new r.q({ max: 30, ttl: 6e5 }),
        blogDetailCache: new r.q({ max: 30, ttl: 36e5 }),
        myProfileCache: new r.q({ max: 30, ttl: 36e5 }),
        countryCache: new r.q({ max: 30, ttl: 36e5 }),
        stateListCache: new r.q({ max: 30, ttl: 144e5 }),
        cityListCache: new r.q({ max: 30, ttl: 144e5 }),
        contentRatingCache: new r.q({ max: 30, ttl: 144e5 }),
      };
    },
    83251: (e, a, t) => {
      t.d(a, { A: () => o });
      var r = t(93769),
        s = t(50121);
      t(49993);
      let o = ({
        typePrefix: e,
        apiCall: a,
        cache: t,
        getVersion: o,
        getKey: n,
        ttl: l = 72e5,
        wrapData: d = !1,
      }) =>
        (0, r.zD)(e, async (e, { rejectWithValue: t }) => {
          try {
            await (0, s.O)();
            let t = await a(e);
            return t?.data;
          } catch (e) {
            return t(e);
          }
        });
    },
  },
]);
