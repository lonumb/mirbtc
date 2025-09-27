import React, { useState } from "react";
import axios from "axios";


const Topup = () => {
    const [tab, setTab] = useState<'topup' | 'withdraw'>("topup");
    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-slate-900 to-black relative overflow-hidden">
            {/* 背景图层 */}
            <div 
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.85)), url('/images/01.jpg')" }}
            ></div>

            {/* 主内容卡片 */}
            <div className="relative z-20 min-h-screen flex items-center justify-center px-6 py-20">
                <div className="max-w-4xl w-full">
                    {/* 标题区 */}
                    <div className="text-center mb-10">
                        <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-2xl mb-2">
                            <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent">Top-up / Withdraw</span>
                        </h1>
                        <p className="text-lg text-cyan-200 font-semibold mt-2">USD Top-up & Balance Withdrawal</p>
                    </div>

                    {/* 选项卡 */}
                    <div className="flex mb-8 border-b-2 border-cyan-400/30">
                        <button
                            className={`flex-1 py-3 text-xl font-bold border-b-4 transition-colors duration-200 ${tab === 'topup' ? 'border-yellow-400 text-yellow-300 bg-black/30' : 'border-transparent text-gray-400'}`}
                            onClick={() => setTab('topup')}
                        >Top-up</button>
                        <button
                            className={`flex-1 py-3 text-xl font-bold border-b-4 transition-colors duration-200 ${tab === 'withdraw' ? 'border-cyan-400 text-cyan-300 bg-black/30' : 'border-transparent text-gray-400'}`}
                            onClick={() => setTab('withdraw')}
                        >Withdraw</button>
                    </div>

                    {/* 内容卡片 */}
                    <div className="bg-black/60 backdrop-blur-lg border-2 border-cyan-400/30 rounded-2xl p-8 shadow-2xl">
                        {tab === 'topup' ? <TopupPanel /> : <WithdrawPanel />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Topup;

function TopupPanel() {
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);

    const handleTopup = async () => {
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            alert("Please enter a valid top-up amount");
            return;
        }
        setLoading(true);
        try {
            // send amount to backend
            const res = await axios.post(`http://localhost:30011/api/xsolla/payment/token`, { amount });
            if (!res.data.status || !res.data.data?.token) {
                alert("Failed to get token");
                return;
            }
            const token = res.data.data.token;
            // If user region mismatches, page may not open
            const sandboxUrl = `https://sandbox-secure.xsolla.com/paystation4/?token=${token}`;
            window.location.href = sandboxUrl;
        } catch {
            alert("Top-up failed");
        } finally {
            setLoading(false);
        }
    };

        return (
            <div>
                <div className="mb-6">
                    <label className="block mb-3 text-yellow-300 font-semibold text-lg">💵 Top-up Amount (USD)</label>
                    <div className="relative">
                        <input
                            type="number"
                            min="1"
                            className="w-full bg-slate-800/80 border-2 border-yellow-400/50 rounded-xl px-4 py-3 text-yellow-50 text-lg font-semibold focus:border-yellow-400 focus:outline-none transition-colors placeholder-yellow-300/60 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            placeholder="Enter amount"
                            value={amount}
                            onChange={e => setAmount(e.target.value)}
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-yellow-300 font-bold">USD</div>
                    </div>
                </div>
                <div
                    className="w-full relative bg-gradient-to-br from-yellow-700 to-origin-700 text-white font-extrabold py-3 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 shadow-xl"
                    onClick={handleTopup}
                >
                    <span className="drop-shadow-lg tracking-wider">{loading ? "Topping up..." : "Top-up now"}</span>
                </div>

                <hr></hr>

                <TopupRecord />
            </div>
        );
}

function WithdrawPanel() {
    const [balance, setBalance] = useState<number | null>(null);
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);

    React.useEffect(() => {
        // Assume backend has balance API
        axios.get("http://localhost:30011/api/user/balance").then(res => {
            setBalance(res.data?.data?.balance ?? 0);
        });
    }, []);

    const handleWithdraw = async () => {
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            alert("Please enter a valid withdrawal amount");
            return;
        }
        if (balance !== null && Number(amount) > balance) {
            alert("Withdrawal amount cannot exceed available balance");
            return;
        }
        setLoading(true);
        try {
            // Assume there is a withdraw API
            await axios.post("http://localhost:30011/api/user/withdraw", { amount: Number(amount) });
            alert("Withdrawal request submitted");
            setAmount("");
            // Refresh balance
            const res = await axios.get("http://localhost:30011/api/user/balance");
            setBalance(res.data?.data?.balance ?? 0);
        } catch {
            alert("Withdrawal failed");
        } finally {
            setLoading(false);
        }
    };

        return (
            <div>
                <div className="mb-6">
                    <div className="mb-3 text-cyan-300 font-semibold text-lg">Available balance: <span className="font-bold text-green-400">{balance === null ? 'Loading...' : `$${balance}`}</span></div>
                    <div className="relative">
                        <input
                            type="number"
                            min="1"
                            className="w-full bg-slate-800/80 border-2 border-cyan-400/50 rounded-xl px-4 py-3 text-cyan-50 text-lg font-semibold focus:border-cyan-400 focus:outline-none transition-colors placeholder-cyan-300/60 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            placeholder="Enter withdrawal amount"
                            value={amount}
                            onChange={e => setAmount(e.target.value)}
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cyan-300 font-bold">USD</div>
                    </div>
                </div>
                <div
                    className="w-full relative bg-gradient-to-br from-cyan-900 to-blue-900 hover:from-cyan-950 hover:to-blue-950 text-white font-extrabold py-3 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 shadow-xl border-2 border-cyan-900/40 active:scale-95 active:shadow-lg focus:outline-none focus:ring-4 focus:ring-cyan-700/40"
                    style={{ boxShadow: '0 4px 16px 0 rgba(0,60,120,0.18)' }}
                    onClick={handleWithdraw}
                >
                    <span className="drop-shadow-lg tracking-wider">{loading ? "Withdrawing..." : "Withdraw now"}</span>
                </div>
            </div>
        );
}

type TopupRecordItem = {
    transaction: {
        id: number;
        payment_method?: { name?: string };
        transfer_date?: string;
        create_date?: string;
        status?: string;
    };
    payment_details?: {
        payment?: { amount?: number; currency?: string };
    };
    purchase?: {
        simple_checkout?: { amount?: number; currency?: string };
    };
};
function TopupRecord() {
    const [records, setRecords] = useState<TopupRecordItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refundLoading, setRefundLoading] = useState(null);

    React.useEffect(() => {
        setLoading(true);
        getRecord()
    }, []);

    const getRecord = ()=>{
        axios.get("http://localhost:30011/api/xsolla/transactions/user123")
            .then(res => {
                if (res.data?.status && Array.isArray(res.data.data)) {
                    setRecords(res.data.data);
                } else {
                    setError("获取充值记录失败");
                }
            })
            .catch(() => setError("获取充值记录失败"))
            .finally(() => setLoading(false));
    }

    if (loading) return <div className="text-gray-400 text-center py-4">Loading top-up records...</div>;
    if (error) return <div className="text-red-400 text-center py-4">{error}</div>;
    if (!records.length) return <div className="text-gray-400 text-center py-4">No top-up records</div>;

    

    
    const handleRefund = async (transactionId: number) => {
        if (!window.confirm('确定要申请退款吗？')) return;
        setRefundLoading(transactionId);
        try {
            await axios.get(`http://localhost:30011/api/xsolla/refund/${transactionId}`);
            alert('退款申请已提交');
            // 刷新记录
            getRecord();
        } catch {
            alert('退款失败');
        } finally {
            setRefundLoading(null);
        }
    };

    return (
        <div className="mt-8">
            <h3 className="text-lg font-bold text-yellow-300 mb-4">Top-up Records</h3>
            <div className="overflow-x-auto rounded-xl">
                <table className="min-w-full text-sm text-left text-gray-200">
                    <thead className="bg-slate-800/80">
                        <tr>
                            <th className="px-4 py-2 font-semibold">ID</th>
                            <th className="px-4 py-2 font-semibold">Time</th>
                            <th className="px-4 py-2 font-semibold">Amount</th>
                            <th className="px-4 py-2 font-semibold">Currency</th>
                            <th className="px-4 py-2 font-semibold">Payment Method</th>
                            <th className="px-4 py-2 font-semibold">Status</th>
                            <th className="px-4 py-2 font-semibold">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-black/40 divide-y divide-slate-700">
                        {records.map((item, idx) => {
                            const t = item.transaction;
                            const pd = item.payment_details?.payment || {};
                            const sc = item.purchase?.simple_checkout || {};
                            const payMethod = t?.payment_method?.name || "-";
                            const statusMap: Record<string, string> = {
                                "done": "Success",
                                "canceled": "Canceled",
                                "error": "Failed",
                                "in_progress": "Processing"
                            };
                            const statusColor: Record<string, string> = {
                                "done": "text-green-400",
                                "canceled": "text-gray-400",
                                "error": "text-red-400",
                                "in_progress": "text-yellow-300"
                            };
                            // 优先展示simple_checkout金额和币种，否则用payment
                            const amount = sc.amount ?? pd.amount ?? "-";
                            const currency = sc.currency ?? pd.currency ?? "-";
                            // 时间优先transfer_date
                            const date = t?.transfer_date || t?.create_date || "-";
                            let showDate = date;
                            if (date && date.length > 10) showDate = date.replace("T", " ").slice(0, 19);
                            const status = t?.status || "";
                            return (
                                <tr key={t?.id || idx}>
                                    <td className="px-4 py-2 whitespace-nowrap">{t?.id}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{showDate}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{amount}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{currency}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{payMethod}</td>
                                    <td className={`px-4 py-2 whitespace-nowrap font-bold ${statusColor[status] ?? ''}`}>{(statusMap[status] ?? status) || '-'}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">
                                        <button
                                            className="px-3 py-1 rounded bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold shadow hover:from-red-700 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                            disabled={refundLoading === t?.id || status !== 'done'}
                                            onClick={() => handleRefund(t.id)}
                                        >
                                            {refundLoading === t?.id ? 'Refunding...' : 'Refund'}
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}