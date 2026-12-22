import {FileChartColumnIncreasing, Download,TrendingUp, TrendingDown, TrendingUpDown,
    ChevronDown,Fuel,CircleSmall, CalendarDays, Box,
    ArrowRight,Check, ArrowBigUpDash, ArrowDownToLine, GitCommitHorizontal, CircleCheck, Zap} from "lucide-react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter
} from "@/components/ui/table"

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

import { demandData, comparativeData, fraudData, allocationData } from "../../lib/utils";
import PinBarChart from "../component/bar-chart";
import FuelDonutChart from "../component/pie-chart";
import BarList from "../component/bar-list";



export default function dashboard() {
    const fuelColor: Record<string, string>   = {
        Diesel: "#687EFF",
        Octane: "#8E1EA2",
        JetA: "#FF9A00",
        Petrol: "#08CB00",
        Kerosene: "#8FA28A"
    }

    const fraudColor: Record<string, string>   = {
        High: "#C3110C",
        Medium: "#FF9808",
        Low: "#AF8EB1"
    }

    return <main className="space-y-5 w-full">
        <div className="w-full flex flex-col md:flex-row items-start justify-between py-1 gap-2">
            <div className="flex flex-col items-start gap-1">
                <p className="text-gray-600 text-xs">Regional Review - Abuja Division</p>
                <p className="text-gray-600 font-semibold text-sm">Executive Dashboard</p>
            </div>
            <div className="flex flex-col md:items-end items-start gap-1 justify-start min-w-0 w-full">
                <p className="w-full text-gray-600 text-[0.6rem] md:text-end text-start">
                    Last refreshed 01 Jan 2027, 09:42 AM. Auto-refresh every 5min
                </p>

                <div className="flex flex-wrap items-center justify-start md:justify-end gap-2">
                    <div className="flex items-center gap-2 rounded-full px-2 py-1 border border-gray-400">
                        <CalendarDays size={15} className="text-gray-600"/>
                        <p className="text-xs text-gray-600">01 June - 30 June, 2026</p>
                        <ChevronDown size={15} className="text-gray-600"/>
                    </div>
                    <div className="flex items-center gap-2 rounded-full px-2 py-1 border border-gray-400">
                        <p className="text-xs text-gray-600">All Deports </p>
                        <ChevronDown size={15} className="text-gray-600"/>
                    </div>
                    <div className="flex items-center gap-2 rounded-full px-2 py-1 border border-gray-400">
                        <Download size={15} className="text-gray-600"/>
                        <p className="text-xs text-gray-600">Import</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-full px-2 py-1 border border-gray-400 bg-[#0b3866]">
                        <FileChartColumnIncreasing size={15} className="text-white"/>
                        <p className="text-xs text-white">Generate Report</p>
                    </div>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col items-center flex-1 min-w-0 gap-2">
                <div className="bg-[url('/pat1.jpg')] bg-cover bg-center bg-no-repeat rounded-md bg-black/20 flex flex-col items-start w-full gap-5 p-2">
                    <div className="flex items-center justify-between w-full">
                        <div className="bg-white rounded-full p-2">
                            <Box size={15} className="text-teal-600"/>
                        </div>

                        <div className="bg-white rounded-full px-1 flex items-center gap-1">
                            <TrendingUp size={15} className="text-teal-600"/>
                            <p className="text-[0.4rem] text-teal-600">+8.4%</p>
                        </div>
                    </div>
                    <div className="w-full flex flex-col items-start bg-white/50 backdrop-blur-sm p-1 rounded-md ">
                        <p className="text-[0.6rem] text-black">Demand Requests</p>
                        <p className="text-xl font-semibold">1,284</p>
                        <p className="text-[0.6rem] text-black">vs last month</p>
                    </div>
                </div>


                <div className="flex w-full items-center gap-3 rounded-md p-2 bg-white border border-gray-400 min-w-0 shadow-md shadow-gray-400/40">
                    <div className="bg-teal-100 rounded-full p-2">
                        <Box size={15} className="text-teal-600"/>
                    </div>
                    <div className="w-full flex flex-col items-start">
                        <p className="text-[0.5rem] text-gray-600">Pending Allocation Amount</p>
                        <p className="text-xl">1,284</p>
                        <p className="text-[0.5rem] text-gray-600">10 Request awaiting allocation</p>
                    </div>
                    <TrendingUp size={50} className="text-teal-600"/>
                </div>
            </div>
            <div className="flex flex-col items-center flex-1 min-w-0 gap-2">
                <div className="bg-[url('/pat2.jpg')] bg-cover bg-center bg-no-repeat rounded-md bg-black/20 flex flex-col items-start w-full gap-5 p-2">
                    <div className="flex items-center justify-between w-full">
                        <div className="bg-white rounded-full p-2">
                            <Box size={15} className="text-teal-600"/>
                        </div>

                        <div className="bg-white rounded-full px-1 flex items-center gap-1">
                            <TrendingUp size={15} className="text-teal-600"/>
                            <p className="text-[0.4rem] text-teal-600">+8.4%</p>
                        </div>
                    </div>
                    <div className="w-full flex flex-col items-start bg-white/50 backdrop-blur-sm p-1 rounded-md ">
                        <p className="text-[0.6rem] text-gray-600 ">Active Depots</p>
                        <p className="text-xl font-semibold">30</p>
                        <p className="text-[0.6rem] text-gray-600 ">3 under maintenance</p>
                    </div>
                </div>


                <div className="flex w-full items-center gap-3 rounded-md p-2 bg-white border border-gray-400 min-w-0 shadow-md shadow-gray-400/40">
                    <div className="bg-teal-100 rounded-full p-2">
                        <Box size={15} className="text-teal-600"/>
                    </div>
                    <div className="w-full flex flex-col items-start">
                        <p className="text-[0.5rem] text-gray-600">Fuel Shortage Risk</p>
                        <p className="text-xl">3 Depots</p>
                        <p className="text-[0.5rem] text-gray-600">Diesel below 20% buffer</p>
                    </div>
                    <TrendingUp size={50} className="text-teal-600"/>
                </div>
            </div>
            <div className="flex flex-col items-center flex-1 min-w-0 gap-2">
                <div className="bg-[url('/pat3.jpg')] bg-cover bg-center bg-no-repeat rounded-md bg-black/20 flex flex-col items-start w-full gap-5 p-2">
                    <div className="flex items-center justify-between w-full">
                        <div className="bg-white rounded-full p-2">
                            <Box size={15} className="text-red-600"/>
                        </div>

                        <div className="bg-white rounded-full px-1 flex items-center gap-1">
                            <TrendingUp size={15} className="text-red-600"/>
                            <p className="text-[0.4rem] text-red-600">+8.4%</p>
                        </div>
                    </div>
                    <div className="w-full flex flex-col items-start bg-white/50 backdrop-blur-sm p-1 rounded-md ">
                        <p className="text-[0.6rem] text-gray-600 ">Registered Customers</p>
                        <p className="text-xl font-semibold ">9,672</p>
                        <p className="text-[0.6rem] text-gray-600">142 new this month</p>
                    </div>
                </div>


                <div className="flex w-full items-center gap-3 rounded-md p-2 bg-white border border-gray-400 min-w-0 shadow-md shadow-gray-400/40">
                    <div className="bg-red-100 rounded-full p-2">
                        <Box size={15} className="text-red-600"/>
                    </div>
                    <div className="w-full flex flex-col items-start">
                        <p className="text-[0.5rem] text-gray-600">Overdue Request</p>
                        <p className="text-xl">14</p>
                        <p className="text-[0.5rem] text-gray-600">Pending {">"} 24hr SLA</p>
                    </div>
                    <TrendingDown size={50} className="text-red-600"/>
                </div>
            </div>
            <div className="flex flex-col items-center flex-1 min-w-0 gap-2">
                <div className="bg-[url('/pat4.jpg')] bg-cover bg-center bg-no-repeat rounded-md  flex flex-col items-start w-full gap-5 p-2">
                    <div className="flex items-center justify-between w-full">
                        <div className="bg-white rounded-full p-2">
                            <Box size={15} className="text-amber-400"/>
                        </div>

                        <div className="bg-white rounded-full px-1 flex items-center gap-1">
                            <TrendingUp size={15} className="text-amber-600"/>
                            <p className="text-[0.4rem] text-amber-600">+8.4%</p>
                        </div>
                    </div>
                    <div className="w-full flex flex-col items-start bg-white/50 backdrop-blur-sm p-1 rounded-md ">
                        <p className="text-[0.6rem] text-gray-600">Transaction(MTD)</p>
                        <p className="text-xl font-semibold ">7,418</p>
                        <p className="text-[0.6rem] text-gray-600">vs last month</p>
                    </div>
                </div>


                <div className="flex w-full items-center gap-3 rounded-md p-2 bg-white border border-gray-400 min-w-0 shadow-md shadow-gray-400/40">
                    <div className="bg-amber-100 rounded-full p-2">
                        <Box size={15} className="text-amber-300"/>
                    </div>
                    <div className="w-full flex flex-col items-start">
                        <p className="text-[0.5rem] text-gray-600">Critical Depot Alert</p>
                        <p className="text-xl">0</p>
                        <p className="text-[0.5rem] text-gray-600">critical points</p>
                    </div>
                    <TrendingUpDown size={50} className="text-amber-300 "/>
                </div>
            </div>
        </div>


        <div className="flex flex-col md:flex-row items-start p-2 gap-2">
            <div className="w-full md:w-7/12 min-w-0 bg-white rounded-md space-y-4 shadow-md shadow-gray-400/40">
                <div className="flex items-center justify-between p-2">
                    <div className="flex flex-col items-start gap-1 min-w-0">
                        <p className="text-sm font-semibold">Recent Demand Requests</p>
                        <p className="text-xs text-gray-400">Latest incoming request . awaiting officer review</p>
                    </div>

                    <div className="sm:flex flex-wrap items-center gap-2 hidden">
                        <div className="flex items-center gap-2 rounded-full px-2 py-1 border border-gray-400">
                            <p className="text-[0.6rem] text-gray-600">All Deports </p>
                            <ChevronDown size={15} className="text-gray-600"/>
                        </div>

                        <div className="flex items-center gap-2 rounded-full px-2 py-1 border border-gray-400">
                            <p className="text-[0.6rem] text-gray-600">All Deports </p>
                            <ChevronDown size={15} className="text-gray-600"/>
                        </div>
                    </div>
                </div>

                <div  className="w-full overflow-x-auto">
                    <Table className="min-w-full">
                        <TableHeader className="bg-gray-200 w-full">
                            <TableRow>
                            <TableHead className="text-[0.6rem] text-gray-600">Date/Time</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Customers</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Fuel</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Demand(L)</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Stock(L)</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Depot</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Details</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {demandData.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell className="text-[0.6rem] text-gray-600">
                                        <div className="flex flex-col items-start">
                                        <span className="font-semibold">{item.date}</span>
                                        <span>{item.time}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-[0.6rem] text-gray-600">
                                        <div className="flex flex-col items-start">
                                        <span className="font-semibold">{item.name}</span>
                                        <span>{item.id}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell
                                        className="text-[0.6rem]"
                                        style={{ color: fuelColor[item.fuel] }}
                                        >
                                        <div className="flex items-center gap-0.5">
                                            <Fuel size={10} />
                                            <span className="text-[0.6rem] font-semibold">{item.fuel}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-[0.6rem] text-gray-600">{item.demand}</TableCell>
                                    <TableCell className="text-[0.6rem] text-gray-600">{item.stock}</TableCell>
                                    <TableCell className="text-[0.6rem] text-gray-600">{item.depot}</TableCell>
                                    <TableCell className="text-[0.6rem] text-gray-600">
                                        <div className="flex items-center gap-1">
                                            <span>view</span>
                                            <ArrowRight size={10} className="text-green-500" />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                        <TableFooter>
                            <TableRow className="w-full">
                                <TableCell colSpan={7} className="p-0">
                                <div className="flex items-center justify-between w-full px-4 py-2 ">
                                    <span className=" text-[0.6rem] text-gray-600">showing 7 of 10 pending</span>
                                    <Pagination className="mx-0 w-auto">
                                        <PaginationContent>
                                            <PaginationItem>
                                            <PaginationPrevious href="#" className="text-[0.6rem] text-gray-600"/>
                                            </PaginationItem>
                                            <PaginationItem>
                                            <PaginationLink href="#" isActive className="text-[0.6rem] bg-[#3B3B5E]">1</PaginationLink>
                                            </PaginationItem>
                                            <PaginationItem>
                                            <PaginationLink href="#" className="text-[0.6rem] text-gray-600" >
                                                2
                                            </PaginationLink>
                                            </PaginationItem>
                                            <PaginationItem>
                                            <PaginationLink href="#" className="text-[0.6rem] text-gray-600">3</PaginationLink>
                                            </PaginationItem>
                                            <PaginationItem>
                                            <PaginationEllipsis />
                                            </PaginationItem>
                                            <PaginationItem>
                                            <PaginationNext href="#" className="text-[0.6rem] text-gray-600" />
                                            </PaginationItem>
                                        </PaginationContent>
                                        </Pagination>
                                </div>
                                </TableCell>
                            </TableRow>
                        </TableFooter>
                        </Table>
                </div>
            </div>



            <div className="flex h-full flex-col items-start gap-4 flex-1 min-w-0 w-full">

                {/* ── Card 1: chart takes 3/5 of the column ── */}
                <div className="flex w-full flex-[3] min-h-0 flex-col rounded-md bg-white gap-2 shadow-md shadow-gray-400/40">
                    {/* Header — natural height, won't shrink */}
                    <div className="shrink-0 flex flex-wrap gap-2 items-center justify-between p-2 w-full">
                        <div className="flex flex-col items-start gap-2">
                            <p className="text-xs font-semibold">Depot-wise Fuel Dispensed</p>
                            <p className="text-[0.6rem] text-gray-400">
                            Liters(000s) . stacked by fueltype
                            </p>
                        </div>
                        <div className="flex items-center gap-2 py-1 px-2 rounded-full border border-gray-400">
                            <p className="text-[0.6rem] text-gray-300 bg-[#0b3866] px-2 rounded-full">Daily</p>
                            <p className="text-[0.6rem] text-gray-600">Monthly</p>
                            <p className="text-[0.6rem] text-gray-600">Yearly</p>
                        </div>
                    </div>

                    {/* Chart fills whatever is left — no calc needed */}
                    <div className="min-h-0 flex-1">
                    <PinBarChart minPlotHeight={140} />
                    </div>
                </div>

                {/* ── Card 2: chart takes 2/5 of the column ── */}
                <div className="flex w-full flex-[2] min-h-0 flex-col bg-white rounded-md shadow-md shadow-gray-400/40">
                    <div className="shrink-0 flex items-center justify-between p-2 w-full">
                        <div className="flex flex-col items-start gap-2">
                            <p className="text-xs font-semibold">Fuel Type Distribution</p>
                            <p className="text-[0.6rem] text-gray-400">
                            Share of total dispensed(Nov MTD)
                            </p>
                        </div>
                        <div className="flex items-center gap-2 py-1 px-2 rounded-full border border-gray-400">
                            <p className="text-[0.6rem] text-gray-600">Region . Abuja </p>
                        </div>
                    </div>
                    <div className="min-h-0 flex-1">
                        <FuelDonutChart  />
                    </div>
                </div>

            </div>
        </div>



        <div className="flex flex-col md:flex-row items-start md:items-stretch p-2 gap-2">
            <div className="w-full md:w-7/12 min-w-0 bg-white rounded-md space-y-4 shadow-md shadow-gray-400/40">
                <div className="flex items-center justify-between p-2">
                    <div className="flex flex-col items-start gap-1 min-w-0">
                        <p className="text-sm font-semibold">Comparative Analysis</p>
                        <p className="text-xs text-gray-400">This period vs last month, same period last year vs YoY growth</p>
                    </div>
                </div>

                <div  className="w-full overflow-x-auto">
                    <Table className="min-w-full">
                        <TableHeader className="bg-gray-200 w-full ">
                            <TableRow>
                                <TableHead className="text-[0.7rem] text-gray-600">Metric</TableHead>
                                <TableHead className="text-[0.7rem] text-gray-600">Current</TableHead>
                                <TableHead className="text-[0.7rem] text-gray-600">Last Mo.</TableHead>
                                <TableHead className="text-[0.7rem] text-gray-600">Same LY</TableHead>
                                <TableHead className="text-[0.7rem] text-gray-600">YoY</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody className="space-y-8">
                            {comparativeData.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell className="text-[0.7rem] font-semibold text-gray-600">{item.metric}</TableCell>
                                    <TableCell className="text-[0.7rem] font-semibold text-gray-600">{item.current}</TableCell>
                                    <TableCell className="text-[0.7rem] font-semibold text-gray-600">{item.sameLY}</TableCell>
                                    <TableCell className="text-[0.7rem] font-semibold text-gray-600">{item.lastMo}</TableCell>
                                    <TableCell className="text-[0.7rem] font-semibold text-green-500 flex items-center gap-1"><span><ArrowBigUpDash size={15} /></span>{item.YoY}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>


            <div className="flex flex-col items-start gap-3 bg-white rounded-md w-full md:w-5/12 min-h-0 p-2 shadow-md shadow-gray-400/40">
                <div className="flex flex-col items-start gap-1 min-w-0">
                    <p className="text-sm font-semibold">Fraud/Anomaly Detection</p>
                    <p className="text-xs text-gray-400">Automatic risk Indicators flagged for review</p>
                </div>
                <div className="flex items-center gap-2 min-w-0 w-full">
                    <p className="text-[0.5rem] font-bold p-1 rounded-full">Abormal Demand</p>
                    <p className="text-[0.5rem] font-semibold  p-1 rounded-full">Repeated Partial Allocation</p>
                    <p className="text-[0.5rem] font-semibold  p-1 rounded-full">Excessive Consumption</p>
                    <p className="text-[0.5rem] font-semibold  p-1 rounded-full">Multiple Same-day</p>
                </div>

                <div className="flex flex-col items-start gap-2 w-full flex-1 ">
                    {fraudData.map((item, index) => (
                        <div key={index} className="w-full flex items-center justify-between py-2.5 px-1.5 border-2 border-gray-400 rounded-sm">
                            <p className="text-[0.6rem] font-semibold text-gray-800">{item.id}</p>
                            <p className="text-[0.6rem] font-semibold text-gray-600">{item.type}</p>
                            <p className="text-[0.6rem] text-gray-600">{item.company}</p>
                            <p className="text-[0.5rem] font-semibold flex items-center gap-0.5" style={{ color: fraudColor[item.level] }}><span><CircleSmall size={15}/></span>{item.level}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>




        <div className="bg-white flex flex-col items-start rounded-md p-2 shadow-md shadow-gray-400/40">
            <div className="shrink-0 flex flex-wrap gap-2 items-center justify-between p-2 w-full">
                        <div className="flex flex-col items-start gap-2">
                            <p className="text-xs font-semibold">Recent Demand Requests</p>
                            <p className="text-[0.8rem] text-gray-400">
                            Liters(000s) . stacked by fueltype
                            </p>
                        </div>
                        <div className="flex items-center gap-5 py-2 px-3 rounded-full border border-gray-400">
                            <p className="text-xs text-gray-300 bg-[#0b3866] px-4 py-1 rounded-full">By Fuel</p>
                            <p className="text-xs text-gray-600">By Depot</p>
                            <p className="text-xs text-gray-600">By Customer</p>
                        </div>
            </div>

            <BarList  />
        </div>

        
        
        
        <div className="flex flex-col md:flex-row items-start md:items-stretch p-2 gap-2">
            <div className="w-full md:w-8/12 min-w-0 bg-white rounded-md space-y-4 shadow-md shadow-gray-400/40">
                <div className="flex items-center justify-between p-2">
                    <div className="flex flex-col items-start gap-1 min-w-0">
                        <p className="text-sm font-semibold">Customer Transaction & Allocation History</p>
                        <p className="text-xs text-gray-400">Last 12 months . 47 transactions . BDT 8.4M total value</p>
                    </div>

                    <div className="sm:flex flex-wrap items-center gap-2 hidden">
                        <div className="flex items-center gap-2 rounded-full px-2 py-1 border border-gray-400">
                            <p className="text-[0.6rem] text-gray-300">Period </p>
                            <p className="text-[0.6rem] text-gray-600 font-semibold">Last 12M </p>
                        </div>

                        <div className="flex items-center gap-2 rounded-full px-2 py-1 border border-gray-400">
                            <ArrowDownToLine size={12} className="text-gray-600"/>
                            <p className="text-[0.6rem] text-gray-600">Export </p>
                        </div>
                    </div>
                </div>

                <div  className="w-full overflow-x-auto">
                    <Table className="min-w-full">
                        <TableHeader className="bg-gray-200 w-full">
                            <TableRow>
                            <TableHead className="text-[0.6rem] text-gray-600">Date/Time</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Type</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Fuel</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Demand(L)</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Allocated(L)</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Fufilled %</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Depot</TableHead>
                            <TableHead className="text-[0.6rem] text-gray-600">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {allocationData.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell className="text-[0.6rem] text-gray-600">
                                        <div className="flex flex-col items-start">
                                        <span className="font-semibold">{item.date}</span>
                                        <span>{item.time}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-[0.6rem] text-black">
                                        <div className="flex flex-col items-start">
                                            <span className="font-semibold">{item.type}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell
                                        className="text-[0.6rem] text-teal-800"
                                        >
                                        <div className="flex items-center gap-0.5">
                                            <GitCommitHorizontal size={10} />
                                            <span className="text-[0.6rem] font-semibold">{item.fuel}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-[0.6rem] font-semibold">{item.demand}</TableCell>
                                    <TableCell className="text-[0.6rem] font-semibold">{item.allocated}</TableCell>
                                    <TableCell className="text-[0.6rem] font-semibold">{item.fufilled}</TableCell>
                                    <TableCell className="text-[0.6rem] font-semibold">{item.depot}</TableCell>
                                    <TableCell className="text-[0.6rem] text-white">
                                        {item.status === "Rejected" ? (
                                            <div className="bg-red-600 flex justify-center rounded-lg px-2 py-1">
                                                <p className="text-[0.5rem] ">{item.status}</p>
                                            </div>
                                        ) : (
                                            <div className="bg-green-500 flex justify-center rounded-lg px-2 py-1">
                                                <p className="text-[0.5rem]">{item.status}</p>
                                            </div>
                                            )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                        <TableFooter>
                            <TableRow className="w-full">
                                <TableCell colSpan={8} className="p-0">
                                <div className="flex items-center justify-between w-full px-4 py-2 ">
                                    <div className="flex items-center gap-4">
                                        <span className=" text-[0.5rem] text-gray-600">Fufillment ratio: 92.4%</span>
                                        <span className=" text-[0.5rem] text-gray-600">Compliance score: A(Excellent)</span>
                                        <div className="flex items-center gap-1">
                                            <CircleCheck size={10} className="text-green-400"/>
                                            <span className=" text-[0.5rem] text-gray-600">no outstanding dues</span>
                                        </div>
                                    </div>
                                    

                                    <div className="text-green-700 flex items-center gap-1 text-[0.6rem]">
                                        <p>view full history(47)</p>
                                        <ArrowRight size={12}/>
                                    </div>
                                </div>
                                </TableCell>
                            </TableRow>
                        </TableFooter>
                        </Table>
                </div>
            </div>

            <div className="w-full md:w-4/12 min-w-0  flex flex-col gap-2 ">
                <div className="bg-white flex flex-col gap-4 shadow-md shadow-gray-400/40 rounded-md p-2">
                    <div className="flex items-center justify-between w-full">
                        <p className="font-semibold text-xs">Approval Workflow</p>
                        <div className="px-1 rounded-full border border-gray-600 w-fit">
                            <p className="text-gray-600 text-[0.6rem]">step 3 of 4</p>
                        </div>
                    </div>

                    <div className="flex items-start justify-between w-full">
                        <div className="flex flex-col items-center gap-2">
                            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white">
                            <Check size={12} />
                            </div>
                            <p className="text-black text-[0.5rem]">submitted</p>
                        </div>

                        <div className="flex-1 h-px bg-gray-300 mt-3" />

                        <div className="flex flex-col items-center gap-2">
                            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white">
                            <Check size={12} />
                            </div>
                            <p className="text-black text-[0.5rem]">validated</p>
                        </div>

                        <div className="flex-1 h-px bg-gray-300 mt-3" />

                        <div className="flex flex-col items-center gap-2">
                            <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-green-600 text-white">
                                <p className="text-[0.6rem] font-semibold text-black">3</p>
                            </div>
                            <p className="text-black text-[0.5rem]">office review</p>
                        </div>

                        <div className="flex-1 h-px bg-gray-300 mt-3" />

                        <div className="flex flex-col items-center gap-2 opacity-50">
                            <div className="flex items-center justify-center w-6 h-6 rounded-full border border-gray-600 text-white">
                                <p className="text-[0.6rem] font-semibold text-black">4</p>
                            </div>
                            <p className="text-black text-[0.5rem]">dispense</p>
                        </div>
                    </div>
                </div>

                <div className="bg-green-100 shadow-md shadow-gray-400/40 rounded-md p-2 border border-green-600 flex flex-col items-start gap-5">
                    <div className="flex items-center gap-2">
                        <Zap size={15} className="text-green-600"/>
                        <p className="text-xs font-semibold">Allocation Decision</p>
                    </div>

                    <div className="flex flex-col items-start w-full gap-4">
                        <div className="flex items-center justify-between border-b border-gray-600 w-full">
                            <p className="text-[0.7rem] text-gray-600">Demanded</p>
                            <p className="text-[0.7rem] text-black font-semibold">5000L</p>
                        </div>

                        <div className="flex items-center justify-between border-b border-gray-600 w-full">
                            <p className="text-[0.7rem] text-gray-600">System.suggested</p>
                            <p className="text-[0.7rem] text-black font-semibold">4200L</p>
                        </div>

                        <div className="flex items-center justify-between border-b border-gray-600 w-full">
                            <p  className="text-[0.7rem] text-gray-600">Depot Available</p>
                            <p className="text-[0.7rem] text-black font-semibold">86,420L</p>
                        </div>

                        <div className="flex items-center justify-between w-full">
                            <p  className="text-[0.7rem] text-gray-600">Allocated Quantity(Litres)</p>
                        </div>
                    </div>


                    <div className="flex flex-col items-start gap-1 w-full">
                        <div className="w-full flex items-stretch justify-between ">
                            <input type="text" placeholder="4000"  className="bg-white py-1 px-2 placeholder:text-xs rounded-l-sm w-full"/>
                            <button className="bg-gray-400 rounded-r-sm py-1 px-2 text-xs">litres</button>
                        </div>

                        <div className="flex items-center gap-2 w-full flex-wrap">
                            <div className="rounded-full px-2 border border-gray-600">
                                <p className="text-[0.6rem] text-gray-600">25%</p>
                            </div>

                            <div className="rounded-full px-2 bg-green-500">
                                <p className="text-[0.6rem] text-white">50%</p>
                            </div>

                            <div className="rounded-full px-2 border border-gray-600">
                                <p className="text-[0.6rem] text-gray-600">75%</p>
                            </div>


                            <div className="rounded-full px-2 border border-gray-600">
                                <p className="text-[0.6rem] text-gray-600">100% Full</p>
                            </div>


                            <div className="rounded-full px-2 border border-gray-600">
                                <p className="text-[0.6rem] text-gray-600">Suggested</p>
                            </div>
                        </div>

                    </div>

                    <div className="flex flex-col items-start w-full gap-3">
                        <p className="text-[0.7rem] text-gray-600">Allocated Quantity(Litres)</p>
                        <div className="flex items-center gap-4">
                            <p className="text-black font-semibold text-[0.5rem]">Rule:</p>
                            <p className="text-gray-400  text-[0.5rem]">Allocating fuel automatically marks this request as </p>
                            <p className="text-black font-semibold text-[0.5rem]">Approved</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 w-full">
                        <button className="border border-gray-600 text-[0.6rem] sm:text-xs text-gray-600 bg-white rounded-sm py-1 px-4">
                            Save Draft
                        </button>

                        <button className="flex items-center justify-center gap-2 grow text-[0.6rem] sm:text-xs text-white bg-green-500 rounded-sm py-1">
                            Confirm Allocation
                            <span><ArrowRight size={15}/></span>
                        </button>
                    </div>


                </div>
            </div>
        </div>
    </main>
};
